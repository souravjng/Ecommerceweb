import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Banner from '../components/Banner';
import {
  ORDER_COLUMNS,
  getOrders,
  getPendingUploadOrders,
  markOrdersUploaded,
} from '../store/orders';
import { supabase, CONFIG_ERROR } from '../config/supabase';

const BUCKET_NAME = 'ecommerce-data';
const RAW_FOLDER = 'raw/orders';

// All Order Details page par sirf pehle 11 columns
const VISIBLE_COLUMNS = ORDER_COLUMNS.slice(0, 11);

const HEADINGS = {
  customerId: 'customerId',
  name: 'name',
  product: 'product',
  items: 'items',
  price: 'price',
  total: 'total',
  city: 'city',
  state: 'state',
  country: 'country',
  time: 'time of submit',
};

const TIMESTAMP_COLUMNS = new Set([
  'time',
  'react_to_S3_Supabase',
  'Fetch_for_databricks',
  'Bronze_recived',
  'Silver_table_time',
  'Gold_completed',
  'Databricks_to_S3',
]);

const formatValue = (column, value) => {
  if (value === null || value === undefined || value === '') return 'Pending';

  if (TIMESTAMP_COLUMNS.has(column)) {
    const isNumeric = typeof value === 'number' || /^\d+$/.test(String(value));
    const date = new Date(isNumeric ? Number(value) : value);
    return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString('en-IN');
  }

  if (column === 'price' || column === 'total') {
    const amount = Number(value);
    return Number.isFinite(amount)
      ? `₹${amount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
      : 'Pending';
  }

  return String(value);
};

const pickProjectColumns = (row) =>
  Object.fromEntries(ORDER_COLUMNS.map((column) => [column, row[column] ?? null]));

const All_orders_details = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState(() => getOrders());
  const [uploading, setUploading] = useState(false);
  const [notification, setNotification] = useState('');
  const [error, setError] = useState('');

  const pendingCount = useMemo(
    () => orders.filter((order) => !order.react_to_S3_Supabase).length,
    [orders]
  );

  const refreshOrders = () => setOrders(getOrders());

  const uploadData = async () => {
    if (!supabase) {
      setError(CONFIG_ERROR);
      setNotification('');
      return;
    }

    const pendingOrders = getPendingUploadOrders();
    if (!pendingOrders.length) {
      setNotification('All visible orders have already been uploaded to Supabase.');
      setError('');
      refreshOrders();
      return;
    }

    setUploading(true);
    setError('');
    setNotification('');

    try {
      // Timestamp is written into the payload and saved locally only after upload succeeds.
      const uploadTime = new Date().toISOString();
      const rows = pendingOrders.map((order) =>
        pickProjectColumns({ ...order, react_to_S3_Supabase: uploadTime })
      );

      const file = new Blob([JSON.stringify(rows, null, 2)], {
        type: 'application/json',
      });
      const filePath = `${RAW_FOLDER}/orders_${Date.now()}.json`;

      const { data, error: uploadError } = await supabase.storage
        .from(BUCKET_NAME)
        .upload(filePath, file, {
          contentType: 'application/json',
          upsert: false,
        });

      if (uploadError) throw uploadError;

      markOrdersUploaded(pendingOrders, uploadTime);
      refreshOrders();
      setNotification(
        `${rows.length} new records uploaded successfully. File: ${data.path}`
      );
    } catch (uploadErr) {
      console.error('Supabase upload error:', uploadErr);
      setError(uploadErr.message || 'Unable to upload orders to Supabase.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <>
      <Banner text="All Order Details" />
      <div className="wrap section">
        <div className="row" style={{ justifyContent: 'space-between', marginBottom: 18 }}>
          <div>
            <h2>Order Data</h2>
            <p>Total records: {orders.length} | Pending Supabase upload: {pendingCount}</p>
          </div>
          <button className="clean-btn" onClick={refreshOrders}>Refresh orders</button>
        </div>

        <div className="table-scroll">
          <table className="orders">
            <thead>
              <tr>
                {VISIBLE_COLUMNS.map((column) => (
                  <th key={column}>{HEADINGS[column] || column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <tr key={`${order.customerId || 'order'}-${order.time || 'no-time'}-${order.product || 'no-product'}-${index}`}>
                  {VISIBLE_COLUMNS.map((column) => (
                    <td key={column}>{formatValue(column, order[column])}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="order-actions">
          <button
            className="upload-btn"
            onClick={uploadData}
            disabled={uploading || pendingCount === 0}
          >
            {uploading ? 'Uploading...' : `Upload ${pendingCount} Pending Records to Supabase`}
          </button>
          <button className="clean-btn" onClick={() => navigate('/clean-data')}>
            Show Clean Data
          </button>
        </div>

        {notification && <p className="upload-success" role="status">✓ {notification}</p>}
        {error && <p className="upload-error" role="alert">{error}</p>}
      </div>
    </>
  );
};

export default All_orders_details;

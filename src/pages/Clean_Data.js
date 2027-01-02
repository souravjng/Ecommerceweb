import React, { useCallback, useEffect, useState } from 'react';
import Banner from '../components/Banner';
import { supabase, CONFIG_ERROR } from '../config/supabase';
import { ORDER_COLUMNS } from '../store/orders';

const BUCKET_NAME = 'ecommerce-data';
const CLEANED_FILE = 'cleaned/orders/orders_cleaned.json';

const TIMESTAMP_COLUMNS = new Set([
  'time',
  'react_to_S3_Supabase',
  'Fetch_for_databricks',
  'Bronze_recived',
  'Silver_table_time',
  'Gold_completed',
  'Databricks_to_S3',
]);

const parseRecords = (text) => {
  const parsed = JSON.parse(text);
  if (Array.isArray(parsed)) return parsed;
  if (Array.isArray(parsed?.data)) return parsed.data;
  if (Array.isArray(parsed?.rows)) return parsed.rows;
  if (Array.isArray(parsed?.records)) return parsed.records;
  return parsed && typeof parsed === 'object' ? [parsed] : [];
};

const formatValue = (column, value) => {
  if (value === null || value === undefined || value === '') return 'Pending';

  if (TIMESTAMP_COLUMNS.has(column)) {
    const numeric = typeof value === 'number' || /^\d+$/.test(String(value));
    const date = new Date(numeric ? Number(value) : value);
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

const Clean_Data = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadCleanData = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      if (!supabase) throw new Error(CONFIG_ERROR);

      const { data: file, error: downloadError } = await supabase.storage
        .from(BUCKET_NAME)
        .download(CLEANED_FILE);

      if (downloadError) throw downloadError;

      const records = parseRecords(await file.text());
      const visibleRows = records.map((row) =>
        Object.fromEntries(ORDER_COLUMNS.map((column) => [column, row[column] ?? null]))
      );

      const toMs = (v) => (/^\d+$/.test(String(v)) ? Number(v) : Date.parse(v) || 0);
      visibleRows.sort((a, b) => toMs(b.time) - toMs(a.time));
      setData(visibleRows);
    } catch (err) {
      console.error('Unable to load cleaned order data:', err);
      setError(err.message || 'Unable to download cleaned data from Supabase.');
      setData([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCleanData();
  }, [loadCleanData]);

  return (
    <>
      <Banner text="Clean Orders Data" />
      <div className="wrap section">
        <div className="row" style={{ justifyContent: 'space-between', marginBottom: 18 }}>
          <div>
            <h2>Databricks Gold Output</h2>
            <p>Records received from Supabase: {data.length}</p>
          </div>
          <button className="clean-btn" onClick={loadCleanData} disabled={loading}>
            {loading ? 'Refreshing...' : 'Refresh Clean Data'}
          </button>
        </div>

        {loading ? (
          <p>Loading cleaned data from Supabase...</p>
        ) : error ? (
          <p className="upload-error" role="alert">{error}</p>
        ) : data.length === 0 ? (
          <div className="no-data">
            <h2>No cleaned data found</h2>
            <p>Run the Databricks fetch notebook, pipeline, and export notebook first.</p>
          </div>
        ) : (
          <div className="table-scroll">
            <table className="orders">
              <thead>
                <tr>{ORDER_COLUMNS.map((column) => <th key={column}>{column === 'time' ? 'time of submit' : column}</th>)}</tr>
              </thead>
              <tbody>
                {data.map((row, index) => (
                  <tr key={`${row.customerId || 'row'}-${row.time || index}-${index}`}>
                    {ORDER_COLUMNS.map((column) => (
                      <td key={column}>{formatValue(column, row[column])}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
};

export default Clean_Data;

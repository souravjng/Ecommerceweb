
import sampleOrders from './SampleOrders';

const STORAGE_KEY = 'placedOrders';

// All columns required by the project
export const ORDER_COLUMNS = [
  'customerId',
  'name',
  'product',
  'items',
  'price',
  'total',
  'city',
  'state',
  'country',
  'time',
  'react_to_S3_Supabase',
  'Fetch_for_databricks',
  'Bronze_recived',
  'Silver_table_time',
  'Gold_completed',
  'Databricks_to_S3',
];

const PIPELINE_TIMESTAMP_COLUMNS = ORDER_COLUMNS.slice(10);

// Convert empty values into null
const emptyToNull = (value) => {
  if (value === null || value === undefined) {
    return null;
  }

  const text = String(value).trim();

  return text === '' ? null : text;
};

// Convert values into numbers safely
const toNumberOrNull = (value) => {
  if (value === null || value === undefined || value === '') {
    return null;
  }

  const number = Number(value);

  return Number.isFinite(number) ? number : null;
};

// Normalize every order to the required columns
const normalizeOrder = (order = {}) => {
  const price = toNumberOrNull(order.price);
  const items = toNumberOrNull(order.items);

  const calculatedTotal =
    price !== null && items !== null
      ? Math.round(price * items * 100) / 100
      : null;

  const normalized = {
    customerId: emptyToNull(order.customerId),
    name: emptyToNull(order.name),
    product: emptyToNull(order.product),
    items,
    price,
    total: toNumberOrNull(order.total) ?? calculatedTotal,
    city: emptyToNull(order.city),
    state: emptyToNull(order.state),
    country: emptyToNull(order.country),
    time: toNumberOrNull(order.time),
  };

  PIPELINE_TIMESTAMP_COLUMNS.forEach((column) => {
    normalized[column] = order[column] ?? null;
  });

  return normalized;
};

// Generate a unique key for each order
const getOrderKey = (order) =>
  [
    order.customerId,
    order.time,
    order.product,
    order.items,
    order.price,
    order.name,
  ]
    .map((value) =>
      value === null || value === undefined ? '' : String(value)
    )
    .join('::');

// Get orders saved in localStorage
export const getPlacedOrders = () => {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || '[]'
    );

    return Array.isArray(saved)
      ? saved.map(normalizeOrder)
      : [];
  } catch (error) {
    console.error('Unable to read saved orders:', error);
    return [];
  }
};

// Save orders in localStorage
export const saveOrders = (orders) => {
  const safeOrders = Array.isArray(orders)
    ? orders.map(normalizeOrder)
    : [];

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(safeOrders)
  );

  return safeOrders;
};

// Get sample JSON orders + newly placed orders
// Latest order appears first
export const getOrders = () => {
  const samples = Array.isArray(sampleOrders)
    ? sampleOrders
    : [];

  const combined = [
    ...samples,
    ...getPlacedOrders(),
  ].map(normalizeOrder);

  const unique = new Map();

  combined.forEach((order) => {
    const key = getOrderKey(order);

    unique.set(key, {
      ...(unique.get(key) || {}),
      ...order,
    });
  });

  return Array.from(unique.values()).sort((a, b) => {
    return (b.time || 0) - (a.time || 0);
  });
};

// Add an order from the existing checkout
export const addOrder = (customer = {}, cart = []) => {
  return saveOrder(customer, cart);
};

// Save a new order
export const saveOrder = (customer = {}, cart = []) => {
  if (!Array.isArray(cart) || cart.length === 0) {
    return [];
  }

  const orderTime = Date.now();
  const customerId = `CUST-${orderTime}`;

  const newOrders = cart.map((product) => {
    const quantity = Math.max(
      1,
      Number(product.Quantity) || 1
    );

    const productPrice = Number(product.price);

    const price = Number.isFinite(productPrice)
      ? Math.round(productPrice * 10000) / 100
      : null;

    const total =
      price !== null
        ? Math.round(price * quantity * 100) / 100
        : null;

    return normalizeOrder({
      customerId,
      name: customer.name,
      product: product.name,
      items: quantity,
      price,
      total,

      // These fields are optional
      city: customer.city,
      state: customer.state,
      country: customer.country,

      // Order submission time
      time: orderTime,

      // Pipeline timestamps are added later
      react_to_S3_Supabase: null,
      Fetch_for_databricks: null,
      Bronze_recived: null,
      Silver_table_time: null,
      Gold_completed: null,
      Databricks_to_S3: null,
    });
  });

  // Preserve existing saved orders and add new orders
  const existingOrders = getPlacedOrders();

  saveOrders([
    ...newOrders,
    ...existingOrders,
  ]);

  return newOrders;
};

// Update Supabase upload timestamp after successful upload
export const markOrdersUploaded = (
  uploadedOrders,
  uploadTime
) => {
  const uploadedKeys = new Set(
    uploadedOrders.map(getOrderKey)
  );

  const updated = getOrders().map((order) =>
    uploadedKeys.has(getOrderKey(order))
      ? {
          ...order,
          react_to_S3_Supabase: uploadTime,
        }
      : order
  );

  return saveOrders(updated);
};

// Get records that have not yet been uploaded to Supabase
export const getPendingUploadOrders = () => {
  return getOrders().filter(
    (order) => !order.react_to_S3_Supabase
  );
};

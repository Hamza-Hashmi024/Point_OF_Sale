create table if not exists products (
  id text primary key,
  sku text not null unique,
  barcode text,
  name_en text not null,
  name_ar text,
  price_excluding_vat numeric not null,
  price_including_vat numeric not null,
  currency text not null default 'SAR',
  vat_rate numeric not null default 0.15,
  vat_category text not null default 'standard',
  track_inventory integer not null default 1,
  stock_on_hand numeric not null default 0,
  is_active integer not null default 1,
  zood_product_id text,
  updated_at text not null
);

create table if not exists sales (
  id text primary key,
  terminal_id text not null,
  cashier_id text not null,
  branch_id text,
  status text not null,
  subtotal_excluding_vat numeric not null,
  discount_amount numeric not null default 0,
  vat_amount numeric not null,
  total_including_vat numeric not null,
  currency text not null default 'SAR',
  invoice_id text,
  idempotency_key text not null unique,
  completed_at text not null,
  zood_sale_id text
);

create table if not exists sale_items (
  id text primary key,
  sale_id text not null references sales(id),
  product_id text not null,
  sku text not null,
  barcode text,
  product_name_en text not null,
  product_name_ar text,
  quantity numeric not null,
  unit_price_excluding_vat numeric not null,
  discount_amount numeric not null default 0,
  vat_rate numeric not null,
  vat_amount numeric not null,
  total_including_vat numeric not null
);

create table if not exists payments (
  id text primary key,
  sale_id text not null references sales(id),
  method text not null,
  amount numeric not null,
  currency text not null default 'SAR',
  status text not null,
  reference text,
  paid_at text not null,
  zood_payment_id text
);

create table if not exists invoices (
  id text primary key,
  sale_id text not null unique references sales(id),
  invoice_number text not null unique,
  issue_date text not null,
  currency text not null default 'SAR',
  vat_amount numeric not null,
  total_including_vat numeric not null,
  qr_payload text,
  snapshot_json text not null,
  zatca_status text not null default 'not_submitted',
  zood_invoice_id text
);

create table if not exists cashier_sessions (
  id text primary key,
  terminal_id text not null,
  cashier_id text not null,
  opened_at text not null,
  closed_at text,
  opening_cash numeric not null default 0,
  closing_cash numeric
);

create table if not exists settings (
  key text primary key,
  value_json text,
  updated_at text not null
);

create table if not exists zood_connection (
  id text primary key,
  base_url text not null,
  terminal_id text,
  branch_id text,
  access_token_encrypted text,
  connected_at text,
  updated_at text not null
);

create table if not exists sync_queue (
  id text primary key,
  entity_type text not null,
  entity_id text not null,
  operation text not null,
  payload_json text not null,
  status text not null,
  attempts integer not null default 0,
  max_attempts integer not null default 10,
  idempotency_key text not null,
  last_error text,
  next_retry_at text,
  created_at text not null,
  updated_at text not null
);

create table if not exists audit_logs (
  id text primary key,
  actor_id text,
  action text not null,
  entity_type text not null,
  entity_id text,
  metadata_json text,
  created_at text not null
);

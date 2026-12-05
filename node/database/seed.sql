-- RouteFlow demo data for local development.
-- Run schema.sql first. These approximate district coordinates are for demos,
-- not geocoded delivery addresses.

BEGIN;

INSERT INTO warehouses (
  code,
  name,
  address,
  city,
  status,
  location,
  supports_cold_chain,
  supports_hazmat
)
VALUES
  (
    'CAI-01',
    'Nasr City Warehouse',
    'Nasr City, Cairo',
    'Cairo',
    'ACTIVE',
    ST_SetSRID(ST_MakePoint(31.33, 30.06), 4326)::geography,
    TRUE,
    FALSE
  ),
  (
    'CAI-02',
    'Maadi Warehouse',
    'Maadi, Cairo',
    'Cairo',
    'ACTIVE',
    ST_SetSRID(ST_MakePoint(31.25, 29.96), 4326)::geography,
    FALSE,
    FALSE
  ),
  (
    'GIZ-01',
    '6th of October Warehouse',
    '6th of October, Giza',
    'Giza',
    'ACTIVE',
    ST_SetSRID(ST_MakePoint(30.98, 29.95), 4326)::geography,
    FALSE,
    TRUE
  )
ON CONFLICT (code) DO NOTHING;

INSERT INTO customers (
  full_name,
  phone,
  email,
  address_text,
  city,
  location
)
SELECT
  demo.full_name,
  demo.phone,
  demo.email,
  demo.address_text,
  demo.city,
  ST_SetSRID(ST_MakePoint(demo.longitude, demo.latitude), 4326)::geography
FROM (
  VALUES
    ('Nour Ahmed', '+20 100 000 0101', 'nour.ahmed@example.test', '12 Abbas El Akkad St, Nasr City', 'Cairo', 31.3441, 30.0614),
    ('Karim Mostafa', '+20 100 000 0102', 'karim.mostafa@example.test', '8 El Tahrir St, Dokki', 'Giza', 31.2118, 30.0384),
    ('Salma Ibrahim', '+20 100 000 0103', 'salma.ibrahim@example.test', '21 Mostafa Kamel St, Smouha', 'Alexandria', 29.9553, 31.2156),
    ('Youssef Ali', '+20 100 000 0104', 'youssef.ali@example.test', '5 Road 233, Maadi', 'Cairo', 31.2768, 29.9602),
    ('Malak Hassan', '+20 100 000 0105', 'malak.hassan@example.test', '18 North 90 St, New Cairo', 'Cairo', 31.4321, 30.0131),
    ('Omar Fathy', '+20 100 000 0106', 'omar.fathy@example.test', 'Building 4, El Hosary Square', '6th of October, Giza', 30.98, 29.95)
) AS demo(full_name, phone, email, address_text, city, longitude, latitude)
WHERE NOT EXISTS (
  SELECT 1
  FROM customers existing
  WHERE existing.phone = demo.phone
    AND LOWER(existing.full_name) = LOWER(demo.full_name)
);

INSERT INTO products (
  sku,
  name,
  unit,
  requires_cold_chain,
  requires_hazmat
)
VALUES
  ('GEN-001', 'General parcel', 'package', FALSE, FALSE),
  ('COLD-001', 'Cold-chain package', 'package', TRUE, FALSE),
  ('FRAG-001', 'Fragile electronics', 'crate', FALSE, FALSE),
  ('HAZ-001', 'Hazmat cargo', 'package', FALSE, TRUE)
ON CONFLICT (sku) DO NOTHING;

WITH demo_stock(warehouse_code, sku, quantity_on_hand) AS (
  VALUES
    ('CAI-01', 'GEN-001', 200::NUMERIC),
    ('CAI-01', 'COLD-001', 40::NUMERIC),
    ('CAI-01', 'FRAG-001', 30::NUMERIC),
    ('CAI-02', 'GEN-001', 150::NUMERIC),
    ('CAI-02', 'FRAG-001', 20::NUMERIC),
    ('GIZ-01', 'GEN-001', 120::NUMERIC),
    ('GIZ-01', 'FRAG-001', 15::NUMERIC),
    ('GIZ-01', 'HAZ-001', 10::NUMERIC)
)
INSERT INTO warehouse_inventory (
  warehouse_id,
  product_id,
  quantity_on_hand,
  quantity_reserved
)
SELECT
  warehouses.id,
  products.id,
  demo_stock.quantity_on_hand,
  0
FROM demo_stock
JOIN warehouses ON warehouses.code = demo_stock.warehouse_code
JOIN products ON products.sku = demo_stock.sku
ON CONFLICT (warehouse_id, product_id) DO NOTHING;

COMMIT;

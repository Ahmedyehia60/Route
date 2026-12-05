# RouteFlow

RouteFlow is a smart logistics and delivery management system designed to help teams coordinate delivery operations and manage them through a central dashboard. This project combines a Next.js frontend with an Express API and PostgreSQL database.

## Authentication

The authentication system uses secure, cookie-based sessions for dashboard access.

## Features

- Email and password login with Argon2 password verification.
- Short-lived JWT access tokens and rotating refresh tokens. Refresh token hashes are stored in PostgreSQL.
- HTTP-only cookies with `SameSite=Strict`; cookies use `Secure` in production.
- Protected user endpoint and dashboard session check, with refresh and logout support.
- Email password reset using a single-use, eight-digit code that expires after 10 minutes.
- Rate limits on login and password reset endpoints, plus frontend form validation.

## Authentication API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/auth/login` | Sign in and set authentication cookies. |
| `POST` | `/api/auth/refresh` | Rotate the refresh token and renew the access token. |
| `POST` | `/api/auth/logout` | Revoke the current refresh token and clear cookies. |
| `POST` | `/api/auth/password-reset/request` | Email a reset code. |
| `POST` | `/api/auth/password-reset/confirm` | Verify the code and update the password. |
| `GET` | `/api/users/user` | Return the signed-in user's details; requires a valid access token. |

## GIS and Warehouse Mapping

The warehouse network uses PostgreSQL with PostGIS for spatial storage. Warehouse points and shipment destinations use `GEOGRAPHY(Point, 4326)`, and GiST indexes support spatial queries.

### Database setup

Build the database structure, then load the local demo records:

1. `node/database/schema.sql` — creates the tables, columns, constraints, and indexes.
2. `node/database/seed.sql` — inserts demo customers, Egyptian warehouses, products, and sample inventory.

The schema enables the PostGIS extension and creates the `customers`, `warehouses`, `products`, `warehouse_inventory`, and `shipment_items` tables. It also adds customer, warehouse assignment, recipient snapshot, and destination location fields to shipments. Shipments can be created before a warehouse is assigned, so the shipper name and origin are nullable until fulfillment assignment is implemented. The schema uses idempotent table, index, and column creation so it can be rerun without deleting existing records. The seed file avoids duplicating demo customers, warehouses, products, and inventory rows when rerun. PostGIS must be installed on the PostgreSQL server before applying the schema.

Warehouse locations are stored as longitude/latitude points in EPSG:4326. For example:

```sql
ST_SetSRID(ST_MakePoint(31.25, 29.96), 4326)::geography
```

`ST_MakePoint` takes longitude first and latitude second. The warehouse and customer coordinates in `seed.sql` are approximate demo points for their districts, not geocoded street addresses.

### Warehouse API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/warehouses` | Return warehouse details and latitude/longitude; requires a valid access token. |

The API extracts latitude and longitude from PostGIS and returns them with the warehouse code, address, city, status, and cold-chain/hazmat capabilities.

### Customer, geocoding, and shipment APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/customers?search=...` | Search and list customer recipients; requires a valid access token. |
| `POST` | `/api/customers` | Create a customer with a saved address and map coordinates; requires a valid access token. |
| `GET` | `/api/geocoding/search?q=...` | Search for address candidates through the backend; requires a valid access token. |
| `POST` | `/api/shipments` | Create a shipment for an existing customer with product SKUs and quantities; requires a valid access token. |

Shipment creation validates the customer and active products, saves the recipient address and PostGIS destination from the customer's saved location, and creates shipment item records in a database transaction. The warehouse remains unassigned (`warehouse_id` is `NULL`). Automatic warehouse selection, inventory checks or reservation, and road-route calculation are not part of this endpoint yet.

Address lookup uses Photon through the backend. Search is triggered explicitly by the user; the public geocoding service does not guarantee availability.

### Warehouse map

The Next.js Warehouses page fetches the authenticated warehouse API and displays the returned locations on an interactive Leaflet map. React Leaflet provides the React map components, while OpenStreetMap tiles provide the visible basemap. Leaflet's attribution is displayed on the map. The map fits the returned warehouse points and lets users select a point to inspect its details.

The map uses `[latitude, longitude]` coordinate pairs. This differs from the longitude-first order used to construct PostGIS points in SQL.

### Current scope

Customer and warehouse storage, inventory tables, shipment destination coordinates, customer and shipment creation APIs, address search, the authenticated warehouse listing endpoint, and the warehouse map are in place. Automatic order-to-warehouse assignment, inventory availability checks and reservation, and road-route calculation are not implemented yet.

## Dashboard UI

The dashboard includes interface previews for the main logistics workflows:

- **Operations dashboard** — operational overview and shipment/trip summaries.
- **Shipments** — shipment summary cards, filters, and an Egypt-based static shipment manifest. The eye action opens a detail drawer with recipient and delivery information, a route illustration, shipment timeline, vehicle, and cargo details. The row menu previews contextual actions such as editing, dispatching, live tracking, rerouting, printing, exception reporting, and cancellation. The new-shipment modal previews customer selection, delivery location, cargo items, handling options, and an SLA due date.
- **Dispatch Board** — available drivers, unassigned orders, and dispatch deployment controls.
- **Trip Planning** — draft trip summary, waypoint itinerary, and route analysis.
- **Live Tracking** — fleet stream, vehicle details, and a map interface.
- **Exceptions Center** — incident queue, summary, recovery options, and incident visualization.
- **Warehouses** — warehouse directory and details, now connected to the authenticated API and Leaflet map described above.
- **Fleet & Drivers** — static fleet directory with vehicle status, driver assignment, cargo capacity, service reminders, search, and filters.
- **Customers** — recipient directory loaded from the authenticated customer API, with search, phone numbers, saved delivery addresses, and shipment activity placeholders.

Most operational screens remain static interface previews backed by local demo data. Shipment drawer details and row actions do not update records. The new-shipment modal is not connected to the shipment API yet, and its customer selection/addition is still local to the preview. Customer and shipment creation APIs exist, but the shipment list and detail views are still static. Other controls and displayed metrics are not all connected to backend workflows yet. Analytics and Settings navigation entries do not have dedicated pages yet.

## Configuration

Set `NEXT_PUBLIC_API_URL` in `next/.env`, for example:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Configure `DATABASE_URL`, `JWT_SECRET`, `RESET_OTP_SECRET`, `EMAIL_USER`, `EMAIL_PASSWORD`, and `NODE_ENV` in `node/.env`. Keep secrets private and do not commit `.env` files.

## Run Locally

Run `npm run dev` in both the `node` and `next` directories, using separate terminals. The API runs on port `5000`; the frontend runs on port `3000` by default.

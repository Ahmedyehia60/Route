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

Apply the base schema first, then the additive GIS and inventory migration to the same database:

1. `node/database/schema.sql`
2. `node/database/migrations/002_gis_warehouse_inventory.sql`

The migration enables the PostGIS extension and creates the `warehouses`, `products`, `warehouse_inventory`, and `shipment_items` tables. It also adds warehouse assignment and destination location fields to shipments. PostGIS must be installed and enabled on the PostgreSQL server before applying this migration.

Warehouse locations are stored as longitude/latitude points in EPSG:4326. For example:

```sql
ST_SetSRID(ST_MakePoint(31.25, 29.96), 4326)::geography
```

`ST_MakePoint` takes longitude first and latitude second. The current Cairo and Giza warehouse records are demo data and are inserted manually; they are not created automatically by the migration.

### Warehouse API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/warehouses` | Return warehouse details and latitude/longitude; requires a valid access token. |

The API extracts latitude and longitude from PostGIS and returns them with the warehouse code, address, city, status, and cold-chain/hazmat capabilities.

### Warehouse map

The Next.js Warehouses page fetches the authenticated warehouse API and displays the returned locations on an interactive Leaflet map. React Leaflet provides the React map components, while OpenStreetMap tiles provide the visible basemap. Leaflet's attribution is displayed on the map. The map fits the returned warehouse points and lets users select a point to inspect its details.

The map uses `[latitude, longitude]` coordinate pairs. This differs from the longitude-first order used to construct PostGIS points in SQL.

### Current scope

Warehouse storage, inventory tables, shipment destination coordinates, the authenticated warehouse listing endpoint, and the warehouse map are in place. Automatic order-to-warehouse assignment, inventory reservation during order creation, address geocoding, and road-route calculation are not implemented yet.

## Dashboard UI

The dashboard includes interface previews for the main logistics workflows:

- **Operations dashboard** — operational overview and shipment/trip summaries.
- **Shipments** — shipment summary cards, filters, and an Egypt-based static shipment manifest. The eye action opens a detail drawer with recipient and delivery information, a route illustration, shipment timeline, vehicle, and cargo details. The row menu previews contextual actions such as editing, dispatching, live tracking, rerouting, printing, exception reporting, and cancellation. The new-shipment modal includes customer selection, pickup/delivery details, GIS coordinates, cargo items, handling options, and an SLA due date.
- **Dispatch Board** — available drivers, unassigned orders, and dispatch deployment controls.
- **Trip Planning** — draft trip summary, waypoint itinerary, and route analysis.
- **Live Tracking** — fleet stream, vehicle details, and a map interface.
- **Exceptions Center** — incident queue, summary, recovery options, and incident visualization.
- **Warehouses** — warehouse directory and details, now connected to the authenticated API and Leaflet map described above.
- **Fleet & Drivers** — static fleet directory with vehicle status, driver assignment, cargo capacity, service reminders, search, and filters.
- **Customers** — static recipient directory for individual delivery customers, with phone numbers, saved delivery addresses, and shipment activity.

Most operational screens are static interface previews backed by local demo data. Shipment drawer details and row actions are previews; they do not update or persist shipment records. The new-shipment modal does not save shipments, and its customer selection/addition is local to the preview. Customer and shipment APIs are not implemented. A shipment customer is the individual recipient, separate from the store or sender. Other controls and displayed metrics are not all connected to backend workflows yet. Analytics and Settings navigation entries do not have dedicated pages yet.

## Configuration

Set `NEXT_PUBLIC_API_URL` in `next/.env`, for example:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Configure `DATABASE_URL`, `JWT_SECRET`, `RESET_OTP_SECRET`, `EMAIL_USER`, `EMAIL_PASSWORD`, and `NODE_ENV` in `node/.env`. Keep secrets private and do not commit `.env` files.

## Run Locally

Run `npm run dev` in both the `node` and `next` directories, using separate terminals. The API runs on port `5000`; the frontend runs on port `3000` by default.

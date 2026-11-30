# PonPon Rider Step 16 — Order import + customer tracking

Added to the Step 15 starter service:
- Admin-only `POST /api/admin/import-order` accepts `{orderId,customer,address}` and creates a job with a tracking code.
- Public `GET /api/track/:trackingCode` returns only order ID, status, rider display name, and last update time.
- Admin page adds a small manual import form and displays tracking codes.
- Existing rider login, rider-scoped jobs, assignment and status updates remain.

## Run locally
1. `npm install`
2. Windows CMD: `set RIDER_ADMIN_KEY=replace-with-a-long-secret`
3. `npm run rider-auth`
4. Open `rider-admin-step15.html` and enter API URL `http://localhost:8090` and the same admin key.
5. Import a sample order, assign it to a rider, then use the tracking code.

## Tracking API example
`GET http://localhost:8090/api/track/TRACKINGCODE`

This is a local prototype. It is not wired to the shop's actual checkout/order database, uses a JSON file, has wildcard CORS and no production TLS, rate limits, audit logging, or hardened admin integration. Do not expose publicly or use real customer personal data before these are addressed.

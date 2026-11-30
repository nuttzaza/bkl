# PonPon Shop — Live Rider Tracking Step 12 (DEMO)

Added files: `live-server.js`, `package-live.json`, `rider-live.html`, `customer-live.html`.

## Run relay on Windows
1. Install Node.js LTS.
2. Open CMD in this folder and run `npm install`.
3. Run `npm start` (relay listens on port 8080).
4. Serve the HTML pages from localhost or HTTPS; do not open as `file://`.
5. Open `rider-live.html`, use order `PP-26001`, WebSocket URL `ws://localhost:8080`, Connect, then Start GPS. Allow location permission.
6. Open `customer-live.html` on another browser/device and use the same order code and relay address. On another device, replace localhost in the relay URL with the host's LAN address (e.g. ws://192.168.x.x:8080); ensure firewall allows port 8080.

## Important limitations
This is an unprotected demonstration relay: anyone who knows an order code and relay address can subscribe; no order/database validation, authentication, TLS, rate limits, durable storage, or automatic stop on completion. Never deploy for customer data or real GPS until secured. Production hosting under HTTPS requires WSS and server authentication/authorization; restrict location sharing to the assigned rider and the specific active order, and stop sharing after completion/cancellation. Geolocation requires HTTPS or localhost. Keep relay behind a secure reverse proxy for production.

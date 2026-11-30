# PonPon Shop Rider Step 14 — Auth starter

เพิ่มตัวอย่าง Backend สำหรับบัญชีไรเดอร์: สร้างบัญชีผ่าน Admin Key, Login ด้วย Username/Password (scrypt password hashing), session token อายุ 12 ชั่วโมง, endpoint ดูงานที่ได้รับมอบหมาย และเปลี่ยนสถานะงานโดยตรวจสิทธิ์ว่าเป็นงานที่ assign ให้บัญชีนี้เท่านั้น

## เริ่มบน Windows
1. ติดตั้ง Node.js LTS
2. CMD ในโฟลเดอร์นี้: `npm install`
3. ตั้งค่า Admin Key ก่อนเปิด server: `set RIDER_ADMIN_KEY=your-long-secret-admin-key`
4. `node rider-auth-server.js` (พอร์ต 8090)
5. เปิด `rider-login.html` ผ่าน localhost หรือหน้าเว็บที่เหมาะสม; API URL เป็น `http://localhost:8090`

## เพิ่มบัญชีไรเดอร์ (PowerShell)
```powershell
$body = @{name='Rider Demo';username='rider01';password='change-this-long-password'} | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri http://localhost:8090/api/admin/riders -Headers @{ 'X-Admin-Key'='your-long-secret-admin-key' } -ContentType 'application/json' -Body $body
```

## API
- POST `/api/admin/riders` — header `X-Admin-Key`; create account
- POST `/api/rider/login` — username/password; returns session token
- GET `/api/rider/jobs` — `Authorization: Bearer <token>`
- POST `/api/rider/jobs/{orderId}` — body `{ "status":"picked_up|delivering|delivered|failed" }`
- POST `/api/rider/logout` — bearer token

The JSON data file is a local starter datastore, not production database. Demo jobs initially have no rider assignment. Assign them by editing `rider-auth-data.json` and setting `riderId` to the rider ID returned when created (for demonstration only).

**Not production-ready:** replace JSON storage with database, use HTTPS, secure secret storage, session persistence/revocation, rate limits, audit logs, CSRF/CORS protections, and connect order IDs/assignments to the shop's authoritative backend before real deployment. Do not expose the Admin key publicly.

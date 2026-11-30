# PonPon Rider Step 21

เพิ่มต้นแบบการเรียกไรเดอร์จากร้านและให้ไรเดอร์เลือก/รับงานที่ยังไม่มีผู้รับ

## API เพิ่ม
- `POST /api/admin/dispatch-request` (X-Admin-Key) รับ `orderId, merchantName, pickupAddress, customer, address, deliveryFee, riderCommission`
- `GET /api/rider/available-jobs` (Bearer token) รายการงานรอรับ
- `POST /api/rider/accept-job` (Bearer token) body `{orderId}` รับงาน โดยตรวจว่ารับไปแล้วหรือไม่

## หน้าเรียกไรเดอร์
เปิด `merchant-dispatch-step21.html` ใส่ API URL และ Admin Key แล้วกรอกข้อมูลส่งคำขอ

## ข้อจำกัด
เป็นต้นแบบ JSON file, หน้าเรียกงานใช้ Admin Key ไม่ใช่บัญชีร้านแยก, ยังไม่มีปุ่มรับงานใน UI ไรเดอร์ (API พร้อม), ไม่ควรนำขึ้นใช้งานจริงโดยไม่มี HTTPS/ฐานข้อมูล/ระบบสิทธิ์และ rate limit.

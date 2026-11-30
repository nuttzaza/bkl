# PonPon Shop — Step 15: Admin จัดการไรเดอร์และมอบหมายงาน

เพิ่ม API สำหรับผู้ดูแล (ใช้ `RIDER_ADMIN_KEY`):
- `GET /api/admin/riders` รายชื่อไรเดอร์ (ไม่ส่งข้อมูลรหัสผ่าน)
- `GET /api/admin/jobs` รายการงาน
- `POST /api/admin/assign` body `{ "orderId": "...", "riderId": "..." }` เพื่อมอบหมาย/เปลี่ยนไรเดอร์

## วิธีทดลอง (Windows)
1. แตก ZIP และเปิด CMD ที่โฟลเดอร์ `ponpon-shop-main`.
2. `npm install`
3. ตั้ง Admin Key: `set RIDER_ADMIN_KEY=ตั้งรหัสลับที่ยาวและคาดเดายาก` (ใน CMD หน้าต่างเดียวกับที่จะรันเซิร์ฟเวอร์)
4. `npm run rider-auth`
5. เปิด `rider-admin-step15.html` ใน browser; ใช้ API URL `http://localhost:8090` และ Admin Key เดียวกัน
6. เพิ่มไรเดอร์ แล้วเลือกไรเดอร์เพื่อมอบหมายงานให้รายการ demo ที่มีอยู่
7. ไรเดอร์เปิด `rider-login.html` เพื่อเข้าสู่ระบบและดูงานที่ถูกมอบหมาย

**ข้อจำกัด/ความปลอดภัย:** เป็น starter demo ใช้ JSON file store และ HTTP/CORS แบบเปิด; Admin Key อยู่ในหน้าเว็บเมื่อกรอก และไม่เหมาะสำหรับเว็บสาธารณะหรือ production. ควรย้าย admin authentication ไป backend, HTTPS, database, audit log และจำกัด CORS ก่อนใช้งานจริง. รายการงาน demo ไม่ใช่รายการคำสั่งซื้อจากระบบร้านจริง.

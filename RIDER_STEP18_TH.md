# PonPon Shop Rider Step 18

เพิ่ม API ยืนยันจัดส่งพร้อมหลักฐานภาพ และหน้าเว็บสำหรับไรเดอร์ถ่าย/เลือกรูปหลักฐาน

## ใช้งาน
1. รันเซิร์ฟเวอร์เดิม: `npm install` และ `set RIDER_ADMIN_KEY=...` จากนั้น `npm run rider-auth`
2. ล็อกอินไรเดอร์จากหน้า `rider-login.html` และรับ token
3. เปิด `rider-proof-step18.html` กรอก API URL, token, Order ID และภาพขนาดไม่เกินประมาณ 650KB
4. ส่งหลักฐานจะเปลี่ยนสถานะงานเป็น `delivered`
5. API ติดตามเดิม `/api/track/:trackingCode` แสดงข้อมูลหลักฐาน (หมายเหตุ/เวลา) และ flag `nearby` เมื่อพิกัดมีค่า distanceToCustomerMeters ต่ำกว่า 500

## Endpoint
- `POST /api/rider/delivery-proof` (Bearer token) body: `{orderId, photo: data:image/jpeg;base64,..., note}`

## ข้อจำกัด
Prototype: ภาพเก็บ inline ใน JSON, ไม่มีระบบตรวจสอบลายเซ็น/เวลาจริง, ไม่มีระยะลูกค้าที่ถูกคำนวณหรือผูกพิกัดลูกค้าจริง, ไม่เหมาะสำหรับข้อมูลจริง/ใช้งาน production ก่อนเพิ่ม HTTPS, DB, จำกัดขนาด/การเก็บไฟล์, audit และ security review.

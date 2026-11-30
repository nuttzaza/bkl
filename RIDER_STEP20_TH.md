# PonPon Shop Rider Step 20 — กระเป๋าเงินไรเดอร์

เพิ่ม API กระเป๋าเงินและรายการจ่ายเงิน โดยเครดิตคำนวณจากงานส่งสำเร็จที่มีหลักฐาน deliveryProof เท่านั้น

## เปิดบริการ
1. `npm install`
2. Windows CMD: `set RIDER_ADMIN_KEY=ตั้งรหัสที่ปลอดภัย`
3. `npm run rider-auth`
4. เปิด `rider-wallet-step20.html` แล้วใส่ API URL และ Token ของไรเดอร์ (รับ Token จากหน้า login/API login)

## API
- GET `/api/rider/wallet` (Bearer Token): ยอดเครดิต/จ่ายแล้ว/คงเหลือ/รายการ
- GET `/api/admin/payouts` (X-Admin-Key): ดูรายการจ่าย
- POST `/api/admin/payouts` (X-Admin-Key): `{riderId, amount, note}` บันทึกจ่ายเงินทันทีเป็น paid และตรวจยอดคงเหลือ

เครดิตในต้นแบบนี้เกิดจากงานที่ส่งสำเร็จพร้อมหลักฐานรูปในระบบเท่านั้น และใช้ค่าคอมมิชชันที่กำหนดในงาน (ค่าเริ่มต้น 30 บาท) การจ่ายเงินเป็นการบันทึก ไม่ใช่การโอนผ่านธนาคารจริง

## ข้อควรระวัง
ต้นแบบใช้ JSON file ไม่มี transaction/locking, admin key แบบ shared, CORS wildcard และ HTTP; ห้ามใช้กับข้อมูลจริงหรือเปิดอินเทอร์เน็ตโดยตรงก่อนปรับปรุงความปลอดภัยและฐานข้อมูล

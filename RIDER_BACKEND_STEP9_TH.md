# PonPon Shop Rider — Step 9 Backend Starter (ภาษาไทย)

## ขอบเขต
ไฟล์ชุดนี้เป็น Backend starter สำหรับระบบไรเดอร์ โดยยังไม่ผูกกับ Cloudflare Worker API เดิมของร้าน เพราะ ZIP ไม่มี source code backend เดิมให้แก้และทดสอบร่วมกัน

## โครงสร้างข้อมูล (SQLite/D1)
ดู `rider-schema.sql` สำหรับตาราง riders, rider_sessions และ rider_deliveries พร้อม index และสถานะที่ใช้

## API contract ที่เสนอ
- `GET /api/rider/jobs` — รายการงานของไรเดอร์ที่ authenticated
- `POST /api/rider/jobs/:orderNumber/status` — เปลี่ยนสถานะ (accepted, picked_up, delivering, delivered, failed)
- `GET /api/admin/riders` — รายชื่อไรเดอร์ (admin authenticated)
- `POST /api/admin/riders` — สร้างไรเดอร์ (admin authenticated)
- `POST /api/admin/orders/:orderNumber/assign-rider` — มอบหมายไรเดอร์ (admin authenticated)

## กฎความปลอดภัยที่ต้อง implement/ทดสอบก่อนใช้งานจริง
1. ตรวจ token ที่ backend ทุก endpoint ห้ามเชื่อการตรวจสิทธิ์จาก browser
2. Admin endpoints ต้องตรวจสิทธิ์ admin จากระบบ auth เดิม
3. Rider endpoints ต้องตรวจ session และจำกัดข้อมูลให้เห็นเฉพาะงานของ rider ID ใน session
4. เปลี่ยนสถานะได้เฉพาะลำดับที่อนุญาต และบันทึก audit log
5. ใช้ HTTPS, rate limit, validation, parameterized SQL, password hashing และ session expiry
6. อย่าเก็บรหัสผ่านหรือ token ใน localStorage หากเลือกได้ ให้ใช้ secure HttpOnly cookie
7. ส่งสถานะ `delivered` ให้ลูกค้าเฉพาะเมื่อ backend ยืนยันสำเร็จ

## ขั้นตอนเชื่อมระบบเดิม
ต้องนำ source code Worker/API เดิมมาแก้ routes และ schema ร่วมกันก่อน deploy; ไม่ควร deploy starter นี้ทับ endpoint production เดิม

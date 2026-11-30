# PonPon Shop Step 13 — จำกัดสิทธิ์ Live Tracking (Demo)

## เริ่มเซิร์ฟเวอร์ (Windows CMD)
```bat
set DEMO_ORDER=PP-26001
set RIDER_TOKEN=replace-with-long-random-rider-token
set CUSTOMER_TOKEN=replace-with-long-random-customer-token
set PORT=8080
npm start
```

## ทดลองหน้าเว็บ
เปิด `rider-live.html` และ `customer-live.html` ผ่าน localhost/HTTPS (ไม่ควรเปิดด้วย file://)
- ออเดอร์ demo ที่อนุญาต: `PP-26001` (ตั้งได้ด้วย DEMO_ORDER)
- หน้าไรเดอร์เลือก role `rider` และใส่ RIDER_TOKEN
- หน้าลูกค้าเลือก role `customer` และใส่ CUSTOMER_TOKEN
- URL WebSocket ในเครื่องเดียว: `ws://localhost:8080`

ระบบ relay Step 13 ตรวจ token, role, order allow-list, จำกัดการส่งพิกัดประมาณ 1 ครั้ง/วินาที และส่งพิกัดจาก rider ไปยัง customer เท่านั้น

**ข้อจำกัดสำคัญ:** Token demo ใช้ร่วมกันทั้ง role และออเดอร์เดียว ไม่มีระบบบัญชี/ฐานข้อมูล/การออก token รายบุคคล, TLS/WSS, token expiry, audit log หรือการยืนยันว่าออเดอร์เป็นของลูกค้าจริง ห้ามใช้กับข้อมูลลูกค้าหรือเปิดสาธารณะ ก่อน production ต้องย้ายการตรวจสิทธิ์ไป Backend จริงและ HTTPS/WSS พร้อม token รายบุคคลและผูก order assignment ในฐานข้อมูล

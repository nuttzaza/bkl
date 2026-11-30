# PonPon Shop Rider Step 19

เพิ่มส่วนบริหารค่าจัดส่งและพื้นที่จัดส่ง (prototype JSON):
- `GET /api/admin/finance` รายงานยอดส่งสำเร็จ ค่าจัดส่งและค่าคอมมิชชันรวม และสรุปรายไรเดอร์
- `GET /api/admin/zones` ดูพื้นที่จัดส่ง
- `POST /api/admin/zones` เพิ่มพื้นที่ `{name, fee, active}`
- นำเข้าออเดอร์ (`POST /api/admin/import-order`) สามารถระบุ `deliveryFee` และ `riderCommission` ได้ หากไม่ส่งใช้ค่าเริ่มต้น 40 และ 30 บาทตามลำดับ
- หน้ารายงาน: `rider-finance-step19.html`

## ใช้งาน
1. แตก ZIP และ `npm install`
2. CMD: `set RIDER_ADMIN_KEY=ตั้งรหัสของคุณ`
3. `npm run rider-auth`
4. เปิด `rider-finance-step19.html` ใส่ API URL และ Admin Key แล้วโหลดรายงาน/เพิ่มพื้นที่

ข้อมูลยังเก็บในไฟล์ JSON; การเพิ่มพื้นที่ยังเป็นข้อมูลจัดการเบื้องต้น ไม่ได้ผูกการคำนวณระยะทาง/ราคาอัตโนมัติกับออเดอร์จริง และยังไม่ควรเปิดเผยบนอินเทอร์เน็ตโดยไม่มี HTTPS, DB, authorization ที่เข้มแข็งและ audit logs.

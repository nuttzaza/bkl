# PonPon Shop Rider — Step 17: GPS ติดตามสด

เพิ่มระบบแชร์ตำแหน่ง GPS จากอุปกรณ์ไรเดอร์และหน้าลูกค้าติดตามตำแหน่ง:
- `POST /api/rider/location` ใช้ Bearer token และตรวจว่าออเดอร์เป็นของไรเดอร์คนนั้น; ตรวจพิกัด latitude/longitude
- `GET /api/track/:trackingCode` ส่งตำแหน่งล่าสุดเพิ่ม (หากมี)
- `rider-gps-step17.html` ไรเดอร์เข้าสู่ระบบ เลือกงานและเปิด/หยุดแชร์ GPS
- `customer-live-step17.html` ลูกค้ากรอก Tracking Code และแผนที่อัปเดตทุก 10 วินาที

## วิธีใช้
1. เปิด terminal ในโฟลเดอร์โปรเจกต์ แล้ว `npm install`
2. ตั้ง Admin key เช่น `set RIDER_ADMIN_KEY=...` และเริ่มบริการ `npm run rider-auth`
3. เปิด `rider-gps-step17.html` จาก localhost หรือเว็บไซต์ HTTPS (มือถือจำเป็นต้องใช้ HTTPS/localhost เพื่อขอ GPS)
4. ไรเดอร์ล็อกอิน เลือกงาน แล้วกดเริ่มแชร์ GPS
5. ลูกค้าเปิด `customer-live-step17.html` ใส่ API URL และ Tracking Code

ข้อจำกัด: เป็น prototype ใช้ JSON file และ CORS wildcard, ยังไม่มี HTTPS server, การเชื่อมระบบร้าน/ฐานข้อมูลจริง, การจำกัดสิทธิ์ติดตาม/ความยินยอมแบบ production หรือการแจ้งเตือน. ควรทดสอบใน localhost/HTTPS และห้ามใช้ข้อมูลจริงก่อน hardening. ตำแหน่งจะถูกบันทึกในไฟล์ข้อมูล JSON.

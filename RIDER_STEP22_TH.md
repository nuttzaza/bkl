# PonPon Shop Rider Step 22

เพิ่มหน้า Mobile Web สำหรับไรเดอร์เข้าสู่ระบบ ดูงานที่เปิดให้รับ และกดรับงานด้วยตนเอง

## ใช้งาน
1. แตก ZIP และเปิด CMD ที่โฟลเดอร์โปรเจกต์
2. `npm install`
3. Windows CMD: `set RIDER_ADMIN_KEY=PonPonSecret2026`
4. `npm run rider-auth`
5. เปิด `rider-app-step22.html` ในเบราว์เซอร์
6. ใส่ API URL (เช่น `http://localhost:8090`) และบัญชีไรเดอร์ที่ Admin สร้างไว้
7. กดเข้าสู่ระบบ, รีเฟรชรายการงาน และกดรับงาน

## หมายเหตุ
ต้นแบบใช้ JSON storage และ CORS wildcard; ก่อนใช้งานจริงควรย้ายฐานข้อมูล, HTTPS, ตรวจสอบสิทธิ์ร้านค้า/Admin, rate limit และ audit log. มือถือที่เชื่อม API ผ่านเครือข่ายต้องใช้ URL/IP ที่เข้าถึงได้ และ HTTPS สำหรับการใช้งานบนเว็บสมัยใหม่.

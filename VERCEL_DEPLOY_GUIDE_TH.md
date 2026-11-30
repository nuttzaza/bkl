# PonPon Shop - Vercel Deploy เตรียมไว้

## สิ่งที่ Deploy บน Vercel ได้จาก ZIP นี้
- หน้า storefront (index.html) และ HTML static pages
- หน้าสาธิต rider/customer/admin (เป็น static frontend)

## ข้อจำกัดที่ต้องทราบ
- `rider-auth-server.js` เป็น Node HTTP server ที่เขียน JSON ลงไฟล์: ไม่ใช่ Vercel Functions พร้อมใช้งานโดยตรง และไฟล์ JSON ไม่ใช่ storage ถาวรบน Vercel
- `live-server.js` เป็น WebSocket server: ควรโฮสต์บนบริการ Node.js ที่รองรับ WebSocket แยก
- ต้องปรับ API URL ในหน้า HTML ให้ชี้ backend ที่ Deploy พร้อม HTTPS/WSS
- ห้ามนำค่า ADMIN KEY, token หรือรหัสผ่านจริงใส่ในหน้าเว็บ static
- ZIP นี้ยังไม่เชื่อม LINE OA webhook และยังไม่ผ่านการทดสอบ production

## Deploy static frontend
1. นำโฟลเดอร์นี้ขึ้น GitHub repository (private แนะนำ)
2. Vercel > Add New > Project > Import repository
3. Root Directory เป็น `ponpon-shop-main` หาก repository มีโฟลเดอร์ครอบ หรือ root ของ repository หากนำเนื้อหาโฟลเดอร์นี้ขึ้นตรงๆ
4. Framework Preset: Other; Build Command ว่าง; Output Directory `.`
5. Deploy Preview ก่อนตรวจสอบทุกหน้า

## Backend แนะนำ
Deploy Node backend บนบริการที่รองรับ persistent storage และ WebSocket หรือย้ายข้อมูล JSON ไปฐานข้อมูล MySQL/PostgreSQL พร้อมแก้ API ให้เหมาะกับ environment ก่อนเปิด production

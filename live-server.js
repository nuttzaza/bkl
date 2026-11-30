// Step 13 secure-ish demo relay: environment token auth, order allow-list, rate limits.
// Still a demo: use HTTPS/WSS reverse proxy, persistent DB auth, audit and consent before production.
const http=require('http');const WebSocket=require('ws');
const RIDER_TOKEN=process.env.RIDER_TOKEN||'demo-rider-change-me';
const CUSTOMER_TOKEN=process.env.CUSTOMER_TOKEN||'demo-customer-change-me';
const ALLOWED_ORDER=process.env.DEMO_ORDER||'PP-26001';
const server=http.createServer((req,res)=>{res.writeHead(200,{'Content-Type':'text/plain; charset=utf-8'});res.end('PonPon Step 13 tracking relay');});
const wss=new WebSocket.Server({server,maxPayload:1024});
function reject(ws,reason){try{ws.close(1008,reason)}catch{}}
wss.on('connection',(ws,req)=>{
 const u=new URL(req.url,'http://localhost'),order=u.searchParams.get('order'),role=u.searchParams.get('role'),token=u.searchParams.get('token');
 if(order!==ALLOWED_ORDER){reject(ws,'order not allowed');return;}
 if(role==='rider'&&token===RIDER_TOKEN)ws.role='rider';else if(role==='customer'&&token===CUSTOMER_TOKEN)ws.role='customer';else{reject(ws,'unauthorized');return;}
 ws.order=order;ws.lastSent=0;
 ws.on('message',raw=>{if(ws.role!=='rider')return;const now=Date.now();if(now-ws.lastSent<1000)return;ws.lastSent=now;
 let d;try{d=JSON.parse(raw.toString())}catch{return}if(d.type!=='position'||!Number.isFinite(d.lat)||!Number.isFinite(d.lng)||Math.abs(d.lat)>90||Math.abs(d.lng)>180)return;
 const msg=JSON.stringify({type:'position',order,lat:d.lat,lng:d.lng,updatedAt:now});wss.clients.forEach(c=>{if(c!==ws&&c.readyState===WebSocket.OPEN&&c.order===order&&c.role==='customer')c.send(msg)});
 });
});server.listen(Number(process.env.PORT||8080),'0.0.0.0',()=>console.log('PonPon Step 13 relay started'));

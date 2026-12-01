// Pixel Craft serveri: sayt fayllari + /api/order (buyurtmalar Telegramga tushadi)
// Ishga tushirish:  node server.js     (Node 18+ kerak, qoʻshimcha paket shart emas)
const http=require('http'),https=require('https'),fs=require('fs'),path=require('path'),zlib=require('zlib');
try{fs.readFileSync(path.join(__dirname,'.env'),'utf8').split(/\r?\n/).forEach(l=>{const m=l.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);if(m&&!(m[1] in process.env))process.env[m[1]]=m[2].replace(/^["']|["']$/g,'')})}catch(_){}
const PORT=+process.env.PORT||8080,TOKEN=process.env.BOT_TOKEN,CHAT=process.env.CHAT_ID;
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.txt':'text/plain; charset=utf-8','.xml':'application/xml','.json':'application/json'};
const PUBLIC=new Set(['index.html','style.css','script.js','rotunda.js','rotunda-shots.js','favicon.svg','og.png','robots.txt','sitemap.xml','privacy.html']);
const hits=new Map();
const limited=ip=>{const now=Date.now(),a=(hits.get(ip)||[]).filter(t=>now-t<600000);a.push(now);hits.set(ip,a);return a.length>5};
const esc=s=>String(s||'').replace(/[\u0000-\u001f]/g,' ').slice(0,1000);
function tg(text){return new Promise((res,rej)=>{
  if(!TOKEN||!CHAT){console.warn('BOT_TOKEN/CHAT_ID yoʻq: buyurtma faqat orders.log ga yozildi');return res()}
  const body=JSON.stringify({chat_id:CHAT,text});
  const r=https.request({hostname:'api.telegram.org',path:'/bot'+TOKEN+'/sendMessage',method:'POST',headers:{'Content-Type':'application/json','Content-Length':Buffer.byteLength(body)},timeout:10000},x=>{let d='';x.on('data',c=>d+=c);x.on('end',()=>x.statusCode===200?res():rej(new Error('telegram '+x.statusCode+' '+d)))});
  r.on('error',rej);r.on('timeout',()=>r.destroy(new Error('timeout')));r.end(body)})}
http.createServer((req,res)=>{
  const ip=(req.headers['cf-connecting-ip']||req.headers['x-forwarded-for']||req.socket.remoteAddress||'').toString().split(',')[0].trim();
  const url=req.url.split('?')[0];
  if(req.method==='POST'&&url==='/api/order'){
    let raw='';req.on('data',c=>{raw+=c;if(raw.length>10000)req.destroy()});
    req.on('end',async()=>{
      const send=(c,o)=>{res.writeHead(c,{'Content-Type':'application/json'});res.end(JSON.stringify(o))};
      if(limited(ip))return send(429,{ok:false});
      let d;try{d=JSON.parse(raw)}catch(_){return send(400,{ok:false})}
      const name=esc(d.name).trim(),phone=esc(d.phone).trim();
      if(name.length<2||phone.length<5)return send(400,{ok:false});
      const text='🆕 Yangi buyurtma (sayt)\n👤 '+name+'\n📞 '+phone+'\n📦 '+esc(d.pkg)+' ('+esc(d.price)+')\n💬 '+(esc(d.msg)||'—')+'\n🌐 til: '+esc(d.lang);
      try{fs.appendFileSync(path.join(__dirname,'orders.log'),new Date().toISOString()+' '+ip+'\n'+text+'\n---\n')}catch(e){console.error('log:',e.message)}
      try{await tg(text);send(200,{ok:true})}catch(e){console.error(e.message);send(502,{ok:false})}
    });return}
  if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405);return res.end()}
  let f=decodeURIComponent(url).replace(/^\/+/,'')||'index.html';
  if(!PUBLIC.has(f)){res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});return res.end('404')}
  fs.readFile(path.join(__dirname,f),(e,buf)=>{
    if(e){res.writeHead(404);return res.end('404')}
    const ext=path.extname(f),h={'Content-Type':MIME[ext]||'application/octet-stream','X-Content-Type-Options':'nosniff','Cache-Control':f==='index.html'?'no-cache':'public, max-age=3600'};
    if(/\.(html|js|css|svg|txt|xml)$/.test(f)&&/gzip/.test(req.headers['accept-encoding']||'')){h['Content-Encoding']='gzip';h.Vary='Accept-Encoding';buf=zlib.gzipSync(buf,{level:6})}
    res.writeHead(200,h);res.end(req.method==='HEAD'?undefined:buf)});
}).listen(PORT,()=>console.log('Pixel Craft: http://localhost:'+PORT+(TOKEN&&CHAT?'  (Telegram bot ulangan)':'  (BOT_TOKEN/CHAT_ID kiritilmagan - buyurtmalar orders.log ga yoziladi)')));

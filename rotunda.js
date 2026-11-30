(() => {
  const J = document.getElementById('journey');
  const stage = J && J.querySelector('.stage');
  const canvas = document.getElementById('c');
  if (!J || !stage || !canvas) return;

  const $ = id => document.getElementById(id);
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const ease = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

  const META = Array.isArray(window.ROTUNDA_META) && window.ROTUNDA_META.length === 50 ? window.ROTUNDA_META : null;
  const S = META
    ? META.map((m, i) => [m[0], m[1], i < 12 ? ['google','yt','ig','wiki','amz','nf','rd','tg','gh','li','sp','x'][i] : 'saas', '#101827', '#f4f3fa', '#7c5cff'])
    : [
    ['Google', 'Qidiruv tizimi', 'google', '#ffffff', '#202124', '#1a73e8'],
    ['YouTube', 'Video platforma', 'yt', '#0f0f0f', '#ffffff', '#ff0000'],
    ['Instagram', 'Foto va reels', 'ig', '#ffffff', '#262626', '#e1306c'],
    ['Wikipedia', 'Erkin ensiklopediya', 'wiki', '#ffffff', '#202122', '#3366cc'],
    ['Amazon', 'Onlayn doʻkon', 'amz', '#e3e6e6', '#0f1111', '#ff9900'],
    ['Netflix', 'Kino va seriallar', 'nf', '#141414', '#ffffff', '#e50914'],
    ['Reddit', 'Muhokama forumi', 'rd', '#dae0e6', '#1c1c1c', '#ff4500'],
    ['Telegram', 'Messenjer', 'tg', '#ffffff', '#000000', '#3390ec'],
    ['GitHub', 'Kod hosting', 'gh', '#0d1117', '#e6edf3', '#238636'],
    ['LinkedIn', 'Kasbiy tarmoq', 'li', '#f3f2ef', '#191919', '#0a66c2'],
    ['Spotify', 'Musiqa va podkast', 'sp', '#121212', '#ffffff', '#1db954'],
    ['X', 'Yangiliklar lentasi', 'x', '#000000', '#e7e9ea', '#1d9bf0']
  ];

  const DESC = {
    uz: S.map(x => x[1]),
    ru: META ? META.map(m => m[3]) : S.map(x => x[1]),
    en: META ? META.map(m => m[4]) : S.map(x => x[1])
  };

  const I18N = {
    uz: {
      t2b: 'Istalgan ekranni bosing',
      t2s: 'saytni devordan torting va ← → bilan varaqlang',
      order: 'Buyurtma',
      fallback: 'Brauzeringiz 3D WebGL ni qoʻllab-quvvatlamaydi.'
    },
    ru: {
      t2b: 'Нажмите на любой экран',
      t2s: 'вытяните сайт со стены и листайте стрелками ← →',
      order: 'Заказать',
      fallback: 'Ваш браузер не поддерживает 3D WebGL.'
    },
    en: {
      t2b: 'Click any screen',
      t2s: 'pull the site off the wall and flip with ← →',
      order: 'Order',
      fallback: 'Your browser does not support 3D WebGL.'
    }
  };

  let curLang = 'uz';
  let pageIdx = 0;

  function getDesc(idx) {
    const list = DESC[curLang] || DESC.uz;
    return list[idx] || S[idx][1];
  }

  function applyHudLang() {
    const d = I18N[curLang] || I18N.uz;
    const rt2 = $('rt2'), ro = $('ro');
    if (rt2) {
      rt2.querySelector('b').textContent = d.t2b;
      rt2.querySelector('small').textContent = d.t2s;
    }
    if (ro) ro.textContent = d.order;
  }

  let renderer;
  if (typeof THREE === 'undefined') {
    stage.insertAdjacentHTML('beforeend', '<p class="rot-fallback">' + I18N.uz.fallback + '</p>');
    return;
  }
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  } catch (e) {
    stage.insertAdjacentHTML('beforeend', '<p class="rot-fallback">' + I18N.uz.fallback + '</p>');
    return;
  }

  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x06050f);
  const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 120);
  camera.rotation.order = 'YXZ';

  const COLS = 12, ROWS = 15, N = COLS * ROWS, R = 7.5, SW = 3.5, SH = 2.2, PITCH = 2.5, H = ROWS * PITCH;

  /* ---- Dual 5x5 HD wall atlases (512x1536 per slot) + dedicated 1280px native HD focus texture ---- */
  const maxTex = (renderer.capabilities && renderer.capabilities.maxTextureSize) || 4096;
  const LOW = (navigator.deviceMemory && navigator.deviceMemory <= 4) || Math.min(innerWidth, innerHeight) < 600 || maxTex < 8192;
  const CW = LOW ? 360 : 512, CH = LOW ? 780 : 1536, GX = 5, GY = 5;
  const ac0 = document.createElement('canvas'), ac1 = document.createElement('canvas');
  ac0.width = ac1.width = CW * GX;
  ac0.height = ac1.height = CH * GY;
  const g0 = ac0.getContext('2d'), g1 = ac1.getContext('2d');
  let g = g0;

const K=CW/400,FONT='Inter,"Segoe UI",Roboto,Arial,sans-serif';
const rc=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
function P(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
const rr=(x,y,w,h,r,c)=>{P(x,y,w,h,r);g.fillStyle=c;g.fill()};
const rst=(x,y,w,h,r,c,lw)=>{P(x,y,w,h,r);g.strokeStyle=c;g.lineWidth=lw||1;g.stroke()};
const dot=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const ring=(x,y,r,c,lw)=>{g.strokeStyle=c;g.lineWidth=lw||1;g.beginPath();g.arc(x,y,r,0,7);g.stroke()};
const ln=(a,b,c,d,col,lw)=>{g.strokeStyle=col;g.lineWidth=lw||1;g.lineCap='round';g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
const T=(t,x,y,s,c,w,f,a)=>{g.fillStyle=c;g.font=(w||400)+' '+s+'px '+(f||FONT);g.textAlign=a||'left';g.fillText(t,x,y);g.textAlign='left'};
const M=(t,s,w,f)=>{g.font=(w||400)+' '+s+'px '+(f||FONT);return g.measureText(t).width};
function WL(t,w,s,wt,f){const a=[];let l='';t.split(' ').forEach(wd=>{const m=l?l+' '+wd:wd;if(M(m,s,wt,f)>w&&l){a.push(l);l=wd}else l=m});a.push(l);return a}
function W(t,x,y,w,s,c,lh,max,wt,f){let a=WL(t,w,s,wt,f);if(max)a=a.slice(0,max);a.forEach((l,k)=>T(l,x,y+k*lh,s,c,wt,f));return y+a.length*lh}
const L=(x,y,w,n,gp,c)=>{for(let k=0;k<n;k++)rr(x,y+k*gp,w-(k%3)*30-(k==n-1?60:0),6,3,c)};
const mag=(x,y,s,c)=>{ring(x,y,s*.3,c,1.7);ln(x+s*.22,y+s*.22,x+s*.42,y+s*.42,c,1.7)};
const bars=(x,y,c)=>[0,6,12].forEach(k=>ln(x,y+k,x+16,y+k,c,2));
const tri=(x,y,s,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x,y);g.lineTo(x+s,y+s/2);g.lineTo(x,y+s);g.fill()};
function heart(x,y,s,c,f){g.beginPath();g.moveTo(x,y+s*.42);g.bezierCurveTo(x-s*.8,y-s*.05,x-s*.4,y-s*.6,x,y-s*.2);g.bezierCurveTo(x+s*.4,y-s*.6,x+s*.8,y-s*.05,x,y+s*.42);if(f){g.fillStyle=c;g.fill()}else{g.strokeStyle=c;g.lineWidth=1.6;g.stroke()}}
function bub(x,y,s,c){rst(x-s*.45,y-s*.4,s*.9,s*.7,s*.3,c,1.6);ln(x-s*.2,y+s*.3,x-s*.35,y+s*.5,c,1.6)}
function rngf(s){let a=(s*2654435761)>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const hs=(h,s,l,a)=>`hsla(${((h%360)+360)%360},${s}%,${l}%,${a==null?1:a})`;
function gl2(x,y,r,c0,c1){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c0);q.addColorStop(1,c1||'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
function lg(x0,y0,x1,y1,st){const q=g.createLinearGradient(x0,y0,x1,y1);st.forEach((c,i)=>q.addColorStop(i/(st.length-1),c));return q}
function ridge(x,y,w,h,base,amp,seed,col){const r=rngf(seed),p1=r()*6,p2=r()*6,p3=r()*6;g.beginPath();g.moveTo(x,y+h);for(let i=0;i<=w;i+=3){const u=i/w;g.lineTo(x+i,y+h*(base-amp*(.55*Math.sin(u*5+p1)+.3*Math.sin(u*11+p2)+.15*Math.sin(u*27+p3))))}g.lineTo(x+w,y+h);g.closePath();g.fillStyle=col;g.fill()}
function pic(x,y,w,h,s){g.save();g.filter='none';g.beginPath();g.rect(x,y,w,h);g.clip();const r=rngf(s+7),k=s%6,hu=(s*47)%360,m=Math.min(w,h);
 if(k==0){g.fillStyle=lg(0,y,0,y+h,[hs(hu+215,55,26),hs(hu+10,75,62),hs(hu+35,95,80)]);g.fillRect(x,y,w,h);const sx=x+w*(.25+r()*.5);gl2(sx,y+h*.55,h*1.1,'rgba(255,238,190,.95)');dot(sx,y+h*.52,h*.07,'#fff6dc');
  [[.5,.2,hs(hu+215,28,66)],[.62,.2,hs(hu+215,30,50)],[.74,.17,hs(hu+210,34,34)],[.9,.1,hs(hu+200,30,14)]].forEach((q,i)=>{ridge(x,y,w,h,q[0],q[1],s*5+i,q[2]);g.fillStyle=lg(0,y+h*(q[0]-.15),0,y+h*(q[0]+.2),['rgba(255,225,190,0)','rgba(255,225,190,.22)']);g.fillRect(x,y+h*(q[0]-.15),w,h*.4)});
  g.fillStyle=hs(hu+200,30,8);for(let i=0;i<9;i++){const px=x+r()*w,ph=h*(.14+r()*.14);g.beginPath();g.moveTo(px,y+h);g.lineTo(px+ph*.18,y+h);g.lineTo(px,y+h-ph);g.fill()}}
 else if(k==1){g.fillStyle=lg(0,y,0,y+h,['#161545','#6a3a7a','#e8745a','#ffc07a']);g.fillRect(x,y,w,h);gl2(x+w*.5,y+h*.72,h*.9,'rgba(255,190,120,.55)');
  for(let bx=x-5;bx<x+w;){const bw=m*(.1+r()*.12),bh=h*(.22+r()*.5);g.fillStyle=hs(245,30,9+r()*8);g.fillRect(bx,y+h*.9-bh,bw,bh+h*.1);for(let wy=y+h*.9-bh+5;wy<y+h*.88;wy+=7)for(let wx=bx+3;wx<bx+bw-3;wx+=6)if(r()>.55){g.fillStyle=hs(45,100,65,.4+r()*.5);g.fillRect(wx,wy,2.5,3.5)}bx+=bw+1}
  rc(x,y+h*.9,w,h*.1,'#0c0b1c');g.fillStyle=lg(0,y+h*.9,0,y+h,['rgba(255,170,90,.35)','rgba(0,0,0,0)']);g.fillRect(x,y+h*.9,w,h*.1)}
 else if(k==2){const hz=y+h*.58;g.fillStyle=lg(0,y,0,hz,['#2a1b4d','#c0446a','#ff8a50','#ffd28a']);g.fillRect(x,y,w,hz-y);const sx=x+w*(.3+r()*.4);gl2(sx,hz,h*.8,'rgba(255,220,150,.85)');dot(sx,hz-h*.02,h*.09,'#fff1c9');
  g.fillStyle=lg(0,hz,0,y+h,['#f09a60','#5a4a7a','#14213d']);g.fillRect(x,hz,w,y+h-hz);for(let i=0;i<22;i++){const ly=hz+3+i*(y+h-hz)/22,lw=m*(.05+r()*.18);g.fillStyle=`rgba(255,${200+r()*40|0},140,${.5-i*.02})`;g.fillRect(sx-lw/2+(r()-.5)*h*.1,ly,lw,1.4)}
  ridge(x,y,w,h,.58,.03,s+3,'#2a1f3d');g.fillStyle='#1a1226';g.beginPath();g.moveTo(x+w*.1,hz+6);g.lineTo(x+w*.1+m*.14,hz+6);g.lineTo(x+w*.1+m*.1,hz+m*.02);g.lineTo(x+w*.1+m*.02,hz+m*.02);g.fill()}
 else if(k==3){g.fillStyle=lg(0,y,w,y+h,[hs(28,50,22),hs(24,55,34),hs(28,45,18)]);g.fillRect(x,y,w,h);for(let i=0;i<8;i++)rc(x,y+i*h/8,w,1,'rgba(0,0,0,.18)');const cx=x+w/2,cy=y+h/2,pr=m*.4;
  dot(cx+pr*.08,cy+pr*.1,pr*1.02,'rgba(0,0,0,.35)');dot(cx,cy,pr,'#f2f0ea');dot(cx,cy,pr*.82,'#e4e1d8');dot(cx,cy,pr*.7,'#faf8f3');
  dot(cx-pr*.12,cy+pr*.05,pr*.42,hs(44,70,86));dot(cx-pr*.2,cy-pr*.04,pr*.2,hs(44,60,93,.7));
  for(let i=0;i<7;i++){const a=i*.9+r();dot(cx+Math.cos(a)*pr*.3+pr*.2,cy+Math.sin(a)*pr*.3,pr*.08,i%3?hs(18,85,52):hs(5,75,45))}
  for(let i=0;i<9;i++){const a=i*.7+1;dot(cx+Math.cos(a)*pr*.45,cy-pr*.05+Math.sin(a)*pr*.35,pr*.05,hs(110,55,32+i%3*8))}
  dot(cx+pr*.28,cy-pr*.1,pr*.12,hs(25,55,30));gl2(cx-pr*.5,cy-pr*.6,pr*.7,'rgba(255,255,255,.28)')}
 else if(k==4){g.fillStyle=lg(0,y,0,y+h,[hs(105,45,16),hs(95,55,34),hs(75,60,50)]);g.fillRect(x,y,w,h);gl2(x+w*.7,y,h*1.2,'rgba(255,255,200,.55)');
  g.fillStyle='rgba(255,255,210,.1)';for(let i=0;i<4;i++){g.beginPath();g.moveTo(x+w*(.5+i*.1),y);g.lineTo(x+w*(.62+i*.1),y);g.lineTo(x+w*(.25+i*.14),y+h);g.lineTo(x+w*(.12+i*.14),y+h);g.fill()}
  for(let i=0;i<9;i++){const tx=x+r()*w,tw=m*(.03+r()*.05);g.fillStyle=lg(tx,0,tx+tw,0,[hs(25,25,8),hs(28,25,20),hs(25,25,8)]);g.fillRect(tx,y,tw,h)}
  for(let i=0;i<14;i++)gl2(x+r()*w,y+r()*h*.7,m*(.1+r()*.2),hs(90+r()*30,65,40,.35));for(let i=0;i<12;i++)dot(x+r()*w,y+r()*h,m*(.01+r()*.025),'rgba(255,255,190,.5)')}
 else{g.fillStyle=lg(0,y,0,y+h,[hs(240,60,6),hs(265,55,14),hs(310,55,20)]);g.fillRect(x,y,w,h);for(let i=0;i<30;i++)dot(x+r()*w,y+r()*h*.6,.6+r(),'rgba(255,255,255,'+(.3+r()*.6)+')');gl2(x+w*.78,y+h*.25,m*.35,'rgba(255,250,230,.8)');dot(x+w*.78,y+h*.25,m*.07,'#fffbe8');
  for(let i=0;i<9;i++)gl2(x+r()*w,y+h*(.5+r()*.5),m*(.12+r()*.25),hs(170+r()*190,95,60,.45));ridge(x,y,w,h,.88,.1,s+9,'#07060f')}
 gl2(x+w/2,y+h/2,Math.max(w,h)*.85,'rgba(0,0,0,0)','rgba(0,0,0,.42)');g.fillStyle=lg(0,y,0,y+h*.5,['rgba(255,255,255,.1)','rgba(255,255,255,0)']);g.fillRect(x,y,w,h);
 for(let i=0;i<Math.min(140,w*h/160);i++){g.fillStyle=r()>.5?'rgba(255,255,255,.07)':'rgba(0,0,0,.09)';g.fillRect(x+r()*w,y+r()*h,1,1)}
 g.restore()}
function av(x,y,r,s){g.save();g.filter='none';g.beginPath();g.arc(x,y,r,0,7);g.clip();g.fillStyle=lg(x,y-r,x,y+r,[hs(s*67,35,62),hs(s*67+30,40,34)]);g.fillRect(x-r,y-r,2*r,2*r);gl2(x-r*.3,y-r*.5,r*1.4,'rgba(255,255,255,.28)');
 const sk=hs(22+s%4*4,40+s%3*8,48+(s*13)%28),hr=hs(25,30,7+(s*7)%22),sh=hs(s*67+180,40,30+s%3*9);
 g.fillStyle=sh;g.beginPath();g.ellipse(x,y+r*1.05,r*.98,r*.64,0,0,7);g.fill();rc(x-r*.15,y+r*.18,r*.3,r*.42,hs(20,35,40+(s*13)%20));
 g.fillStyle=hr;g.beginPath();g.ellipse(x,y-r*.1,r*.43,r*.52,0,0,7);g.fill();
 g.fillStyle=sk;g.beginPath();g.ellipse(x,y-r*.02,r*.33,r*.42,0,0,7);g.fill();gl2(x-r*.1,y-r*.15,r*.35,'rgba(255,255,255,.18)');
 g.fillStyle=hr;g.beginPath();g.ellipse(x,y-r*.36,r*.36,r*.19,0,0,7);g.fill();
 if(r>10){dot(x-r*.13,y-r*.04,r*.035,'#1d1d1d');dot(x+r*.13,y-r*.04,r*.035,'#1d1d1d');ln(x-r*.09,y+r*.17,x+r*.09,y+r*.17,'rgba(130,55,55,.75)',Math.max(1,r*.04))}
 g.restore()}
const INV=new Array(S.length).fill(false),IMG=new Array(S.length).fill(null);let TK=0;
const CTA=S.map(x=>x[0]+' — '+x[1]);
const BRAND_DATA = {
  'ChatGPT': { nav: ['GPT-4o', 'Explore', 'Pricing'], hero: 'Nima ustida ishlayapmiz?', sub: 'Kod yozish, tahlil qilish va gʻoyalarni bir soniyada tayyorlash.', q1: 'Next.js da tezkor sayt arxitekturasi yozib ber', a1: 'Albatta! Quyida App Router, Server Components va edge caching bilan tayyor struktura:', cards: ['Kod yozish', 'Matn tahlili', 'Rasm yaratish', 'Maʼlumot tahlili'] },
  'Claude': { nav: ['Chat', 'Artifacts', 'Projects'], hero: 'Fikrlash va yaratish maydoni', sub: 'Murakkab loyihalar, kod va hujjatlar bilan aniq ishlovchi AI hamroh.', q1: 'React 3D galereya komponentini optimallashtir', a1: 'InstancedMesh va shader UV atlas orqali 180 ta ekranni bitta draw callga tushirdik:', cards: ['Artifacts UI', 'Katta kontekst', 'Kod arxitekturasi', 'Hujjat tahlili'] },
  'Gemini': { nav: ['Gemini 2.5', 'Studio', 'API'], hero: 'Salom, Maruf', sub: 'Matn, kod, rasm va video bilan bir vaqtda ishlovchi multimodal AI.', q1: 'Oʻzbekiston bozori uchun SaaS strategiya tuz', a1: '3 bosqichli mahsulot rejasi: MVP, Click/Payme integratsiyasi va Telegram bot:', cards: ['Multimodal', 'Deep Research', 'Canvas Studio', 'Live API'] },
  'Discord': { nav: ['# umumiy', '# loyiha', '# dizayn'], hero: 'PIXEL CRAFT Jamoasi', sub: '1 420 onlayn · Ovozli kanallar va tezkor muhokamalar', q1: 'Aziz: Yangi 3D shader deploy qilindi!', a1: 'Sardor: Zoʻr chiqibdi, 60 FPS barqaror ishlayapti.', cards: ['Ovozli xona', 'Ekran ulashish', 'Bot webhook', 'Forum kanali'] },
  'Figma': { nav: ['Design', 'Prototype', 'Dev Mode'], hero: 'PixelCraft_Design_System.fig', sub: 'Auto Layout · Variables · 3D Components', items: ['Hero Frame 1440px', 'Mobile Grid 390px', 'Color Tokens', 'Interactive Kit', 'Icon Set 48px', 'Dark Palette'] },
  'Dribbble': { nav: ['Explore', 'Hire Talent', 'Pro'], hero: 'Kreativ dizayn ilhomlari', sub: 'Dunyoning eng kuchli UI/UX dizaynerlari ishlari', items: ['3D Fintech App', 'Dark SaaS UI', 'Minimal Store', 'AI Chat Kit', 'Brand Identity', 'Motion Reel'] },
  'Behance': { nav: ['For You', 'Following', 'Live'], hero: 'Tanlangan kreativ loyihalar', sub: 'Brending, 3D grafika va veb-arxitektura keyslari', items: ['Arch Studio Web', 'Neon Type System', 'E-Commerce 2026', 'Spatial OS UI', 'Packaging Design', '3D Motion Pack'] },
  'Canva': { nav: ['Templates', 'Docs', 'Brand'], hero: 'Bugun nima dizayn qilamiz?', sub: 'Prezentatsiya, post va brend materiallari bir joyda', items: ['Biznes Taqdimot', 'Instagram Post', 'Logo Toʻplam', 'Pitch Deck', 'Poster 2026', 'Video Reel'] },
  'Pinterest': { nav: ['Home', 'Explore', 'Create'], hero: 'Yangi vizual gʻoyalar', sub: 'Minimalizm, interyer, UI dizayn va ilhomlar taxtasi', items: ['Dark Minimal UI', 'Toshkent Arch', 'Typography Grid', 'Neon 3D Art', 'Studio Setup', 'Glass Cards'] },
  'OpenAI': { nav: ['Research', 'API', 'Safety'], hero: 'Sunʼiy intellektni hamma uchun', sub: 'Yangi avlod til, tasvir va mantiqiy fikrlash modellari', metrics: ['99.9%', '128K', '42ms'], logs: ['GPT-4o multimodal model released', 'Realtime Voice API v2 live', 'Sora studio video engine', 'Reasoning benchmark +34%'] },
  'Apple': { nav: ['Mac', 'iPhone', 'Vision'], hero: 'Titanium. Kuch. Aniqlik.', sub: 'Yangi avlod chipi va ultra yorqin ProMotion displey.', metrics: ['M4 Max', '24 soat', '3nm'], logs: ['MacBook Pro 16" — Liquid Retina XDR', 'iPhone 16 Pro — A18 Pro chip', 'Apple Studio Display 5K', 'macOS Sequoia developer tools'] },
  'Linear': { nav: ['Active', 'Cycles', 'Roadmap'], hero: 'Sprint 14 — Q4 Launch', sub: 'Tezkor dasturiy jamoalar uchun muammosiz ish oqimi', metrics: ['94%', '12ms', '48 ta'], logs: ['PX-241  3D Rotunda shader optimization  [Done]', 'PX-242  Click & Payme webhook verify     [In Progress]', 'PX-243  Mobile responsive grid audit     [Review]', 'PX-244  Dark mode contrast calibration   [Done]'] },
  'Vercel': { nav: ['Overview', 'Deployments', 'Analytics'], hero: 'Production: pixelcraft.uz', sub: 'Global Edge Network · 100% Uptime · Zero Config', metrics: ['18ms', '99.99%', '1.2M'], logs: ['✓ Build completed in 14.2s (Edge Ready)', '✓ SSL Certificate renewed automatically', '✓ Core Web Vitals: 100 / 100 Performance', '✓ CDN Cache hit ratio: 98.4%'] },
  'Pixel Craft': { nav: ['Loyihalar', '3D Smeta', 'Aloqa'], hero: 'Raqamli Arxitektura 2026', sub: 'Shablonlarsiz kreativ saytlar, e-commerce va AI tizimlar', metrics: ['50+', '0.6s', '100%'], logs: ['✓ 3D WebGL & Interactive Rotunda', '✓ Click, Payme va Uzum integratsiyasi', '✓ Telegram bot + Admin CRM panel', '✓ @pixelcraft_uzz — 24/7 aloqa'] },
  'Stripe': { nav: ['Payments', 'Billing', 'Connect'], hero: 'Moliyaviy infratuzilma', sub: '135+ valyutada tezkor onlayn toʻlovlar va obunalar', val: '$148,920.00', delta: '+24.8%', rows: ['Toʻlov muvaffaqiyatli · #4921', 'Obuna yangilandi · Pro Plan', 'API Webhook · 200 OK', 'Avtomatik hisob-faktura'] },
  'Payme': { nav: ['Oʻtkazmalar', 'Toʻlovlar', 'Karta'], hero: 'Tezkor va xavfsiz toʻlovlar', sub: 'Humo, Uzcard, Visa va QR toʻlovlar bir ilovada', val: '12 450 000 soʻm', delta: '0% komissiya', rows: ['Karta oʻtkazmasi · Muvaffaqiyatli', 'Kommunal toʻlovlar · Elektr', 'Payme Go QR · Supermarkets', 'Avto-toʻlov · Internet 100 Mb/s'] },
  'Click': { nav: ['Click Up', 'Keshbek', 'Biznes'], hero: 'Qulay moliyaviy ekotizim', sub: 'Har bir toʻlovdan 2% gacha tezkor keshbek', val: '8 940 000 soʻm', delta: '+180k keshbek', rows: ['Click Pass orqali toʻlov', 'Mobil aloqa · Beeline / Ucell', 'Click Market buyurtmasi', 'Davlat bojlari · Tezkor'] },
  'Bloomberg': { nav: ['Markets', 'Tech', 'Crypto'], hero: 'Global Bozorlar Jonli', sub: 'Aksiyalar, valyuta kurslari va makroiqtisodiy tahlil', val: 'NASDAQ 19,842', delta: '+1.84%', rows: ['USD/UZS · 12 860.00 (+0.12%)', 'BTC/USD · $96,420 (+3.4%)', 'AAPL · $238.50 (+1.2%)', 'NVDA · $144.80 (+2.9%)'] },
  'Shopify': { nav: ['Storefront', 'Orders', 'Analytics'], hero: 'Oʻz onlayn doʻkoningizni oching', sub: 'Katalog, ombor, yetkazib berish va tahlil yagona tizimda', items: [['Smart Watch Pro', '1 450 000', '4.9'], ['Minimal Ryukzak', '420 000', '4.8'], ['Simsiz Quloqchin', '690 000', '4.7'], ['Mexanik Klaviatura', '850 000', '4.9'], ['Noutbuk Stend', '290 000', '4.8'], ['USB-C Hub 8-in-1', '340 000', '4.6']] },
  'Nike': { nav: ['New', 'Men', 'Running'], hero: 'AIR MAX 2026 — YANGI AVLOD', sub: 'Yengil amortizatsiya va koʻcha uslubidagi dadil dizayn.', items: [['Air Max Pulse', '1 890 000', '4.9'], ['Pegasus 41 Run', '1 650 000', '4.8'], ['Dunk Low Retro', '1 520 000', '4.9'], ['Tech Fleece Set', '1 380 000', '4.7'], ['Vomero 18 Pro', '1 950 000', '4.9'], ['Jordan Stay 3', '1 780 000', '4.8']] },
  'Uzum Market': { nav: ['Elektronika', 'Kiyim', 'Muddatli'], hero: '1 kunda bepul yetkazib berish', sub: 'Oʻzbekistonning eng yirik onlayn marketpleysi', items: [['iPhone 16 Pro 256GB', '15 900 000', '5.0'], ['Xiaomi Robot S20', '2 490 000', '4.9'], ['Sony WH-1000XM5', '4 150 000', '4.9'], ['Kofe mashina DeLonghi', '3 890 000', '4.8'], ['Samsung Monitor 27"', '2 750 000', '4.8'], ['Tefal Aerogrill', '1 590 000', '4.9']] },
  'OLX.uz': { nav: ['Koʻchmas mulk', 'Avto', 'Elektronika'], hero: 'Minglab foydali eʼlonlar', sub: 'Toshkent va barcha viloyatlarda tezkor oldi-sotdi', items: [['3 xonali kvartira · Yunusobod', '$82 000', 'Yangi'], ['Chevrolet Tracker 2025', '$19 800', '12 ming km'], ['MacBook Pro M3 14"', '$1 450', 'Ideal'], ['Ofis ijarasi · Amir Temur', '$1 200/oy', '110 m²'], ['PlayStation 5 Slim', '$470', '2 joystik'], ['Velosiped Trek Marlin', '$420', 'Yangi']] },
  'Airbnb': { nav: ['Villas', 'Mountains', 'City'], hero: 'Dunyoning istalgan nuqtasida uy', sub: 'Chimyon togʻ villalari, shahar apartamentlari va noyob joylar', items: [['Chimyon Panoramic Villa', '$180 / kecha', '★ 4.96'], ['Toshkent Loft Studio', '$75 / kecha', '★ 4.92'], ['Samarqand Registon Hovli', '$95 / kecha', '★ 4.98'], ['Boʻstonliq Eco Chalet', '$150 / kecha', '★ 4.94']] },
  'Booking.com': { nav: ['Mehmonxonalar', 'Parvozlar', 'Avto'], hero: 'Keyingi sayohatingizni toping', sub: 'Bepul bekor qilish va haqiqiy mehmonlar baholari', items: [['Hilton Tashkent City', '2 400 000 soʻm', '9.4 Aʼlo'], ['Hyatt Regency Tashkent', '2 950 000 soʻm', '9.5 Aʼlo'], ['Silk Road Samarkand', '2 100 000 soʻm', '9.3 Aʼlo'], ['Wyndham Bukhara', '1 450 000 soʻm', '9.1 Zoʻr']] },
  'Medium': { nav: ['For You', 'Tech', 'Design'], hero: 'Fikrlar va chuqur maqolalar', sub: 'Dasturchilar, dizaynerlar va tadbirkorlar minbari', stories: [['2026-yilda WebGL va 3D saytlar qanday ishlaydi?', 'Azizbek T. · 6 daqiqa', '1.8K'], ['Minimalist dizaynda konversiyani 2x oshirish sirlari', 'Madina R. · 4 daqiqa', '2.4K'], ['Node.js da tashqi kutubxonalarsiz tezkor server', 'Sardor K. · 8 daqiqa', '940'], ['Sunʼiy intellekt bilan mahsulot yaratish tajribasi', 'Jasur M. · 5 daqiqa', '3.1K']] },
  'Kun.uz': { nav: ['Oʻzbekiston', 'Jahon', 'Texnologiya'], hero: 'Toshkentda yangi raqamli texnopark va IT markaz ochildi', sub: 'Soʻnggi xabarlar · Iqtisodiyot · Sport · Tahlil', stories: [['Yangi IT-eksport koʻrsatkichlari rekord darajaga yetdi', 'Bugun, 18:40', '42K'], ['Tezyurar poyezdlar qatnovi ikki barobar oshiriladi', 'Bugun, 17:15', '31K'], ['Sunʼiy intellekt boʻyicha xalqaro forum natijalari', 'Bugun, 15:50', '19K'], ['Markaziy Osiyo startaplariga yangi investitsiyalar', 'Bugun, 14:20', '27K']] },
  'BBC': { nav: ['News', 'Sport', 'Innovation'], hero: 'Global Tech & Climate Summit Opens New Era', sub: 'Trusted world journalism · Live updates & analysis', stories: [['Next-gen quantum chips achieve milestone stability', 'Technology · 1h ago', 'Live'], ['European clean energy output hits record 64%', 'Science · 3h ago', 'Read'], ['Architectural landmarks of Central Asia in 3D', 'Culture · 5h ago', 'Watch'], ['Global markets respond to AI productivity surge', 'Business · 6h ago', 'Read']] },
  'CNN': { nav: ['World', 'Business', 'Tech'], hero: 'BREAKING: AI Robotics & Space Breakthroughs in 2026', sub: 'Live headlines, global markets and video reports', stories: [['New orbital telescope captures exoplanet atmosphere', 'Space · 42m ago', 'LIVE'], ['Electric aviation completes first commercial route', 'Tech · 2h ago', 'Video'], ['Major redesign wave hits enterprise software', 'Business · 4h ago', 'Read'], ['World Cup qualifiers schedule announced', 'Sport · 6h ago', 'Update']] },
  'Notion': { nav: ['Workspace', 'Wiki', 'Tasks'], hero: 'Pixel Craft — Loyiha Xaritasi 2026', sub: 'Hujjatlar, vazifalar va jamoaviy bilimlar bazasi', stories: [['Dizayn tizimi va 3D komponentlar', 'Tayyor · 100%', 'High'], ['Toʻlov tizimi (Payme/Click)', 'Jarayonda · 80%', 'High'], ['SEO va tezlik auditi (100/100)', 'Tayyor · 100%', 'Med'], ['AI Konsultant integratsiyasi', 'Tayyor · 100%', 'High']] },
  'Stack Overflow': { nav: ['Questions', 'Tags', 'Users'], hero: 'Top JavaScript & WebGL Savollar', sub: 'Dasturchilar hamjamiyati · Tekshirilgan yechimlar', stories: [['Three.js InstancedMesh UV offset per instance?', '142 votes · JavaScript', '✓ Javob'], ['Node.js native HTTP zero-dependency router?', '89 votes · Node.js', '✓ Javob'], ['CSS 3D preserve-3d perspective on Safari iOS?', '64 votes · CSS3', '✓ Javob'], ['Canvas 2D high-DPI crisp text rendering?', '118 votes · HTML5', '✓ Javob']] },
  'Coursera': { nav: ['Explore', 'Degrees', 'Certificates'], hero: 'Dunyoning yetakchi universitetlari kurslari', sub: 'Google, Meta va Stanford sertifikatlari onlayn', stories: [['Full-Stack Web Engineering Professional', '4.9 ★ (24k)', '6 oy'], ['UI/UX Design & Figma Mastery', '4.8 ★ (18k)', '4 oy'], ['Generative AI & LLM Applications', '4.9 ★ (31k)', '3 oy'], ['Python & Data Science Track', '4.8 ★ (42k)', '5 oy']] },
  'Duolingo': { nav: ['Learn', 'Practice', 'Leagues'], hero: 'Kunlik maqsad: 14 kunlik seriya 🔥', sub: 'Ingliz, rus va nemis tillarini oʻyin orqali oʻrganing', stories: [['1-boʻlim: Kundalik muloqot', 'Tugallangan · 100%', '★ 50 XP'], ['2-boʻlim: Sayohat va xarid', 'Davom etmoqda · 85%', '★ 40 XP'], ['3-boʻlim: Ish suhbati va biznes', 'Faol bosqich', 'Boshlash'], ['Olmos Ligasi: #2 oʻrin', '1 840 XP haftalik', 'Top 3']] },
  'MyGov': { nav: ['Xizmatlar', 'Arizalar', 'Kabinet'], hero: 'Yagona interaktiv davlat xizmatlari', sub: 'Navbatsiz va qogʻozbozliksiz onlayn davlat xizmatlari', stories: [['Soliq va daromad maʼlumotnomasi', 'Onlayn · 1 daqiqa', 'Bepul'], ['Avtotransport sugʻurta va jarimalar', 'Onlayn · Tezkor', 'Faol'], ['Tadbirkorlikni roʻyxatdan oʻtkazish', 'Onlayn · 15 daqiqa', 'Faol'], ['Kadastr va koʻchmas mulk koʻchirmasi', 'Onlayn · 1 kun', 'Faol']] },
  'TikTok': { nav: ['Following', 'Explore', 'LIVE'], hero: '@uz_creators · 3D Web Dizayn', sub: 'Qisqa kreativ videolar va jonli efirlar', cards: ['3D Sayt Qilish 60s', 'Toshkent Tungi Sayr', 'UI/UX Lifehack #14', 'Coding Setup 2026', 'Osh Tayyorlash Pro', 'AI Video Effekt'] },
  'Twitch': { nav: ['Browse', 'Following', 'Live'], hero: 'JONLI: Creative Coding & 3D Shaders', sub: '48 200 tomoshabin · Oʻyinlar, IT va jonli suhbatlar', cards: ['WebGL Live Build', 'CS2 Tashkent Cup', 'Figma Speedrun', 'Synthwave Radio', 'React 19 Deep Dive', 'Dota 2 Pro Match'] },
  'Steam': { nav: ['Store', 'Library', 'Community'], hero: 'Kuzgi Katta Chegirmalar -75%', sub: 'Minglab kompyuter oʻyinlari va yangi relizlar', cards: ['Cyber Odyssey 2026', 'Counter-Strike 2', 'Elden Horizon', 'Red Dead II', 'Forza Apex', 'Hollow Knight'] },
  'IMDb': { nav: ['Movies', 'TV Shows', 'Top 250'], hero: 'Eng yuqori baholangan filmlar', sub: 'Reytinglar, treylerlar va aktyorlar maʼlumotnomasi', cards: ['★ 9.3  Interstellar', '★ 9.2  The Godfather', '★ 9.0  Dark Knight', '★ 8.9  Inception', '★ 8.8  Dune: Part Two', '★ 8.7  Oppenheimer'] },
  'SoundCloud': { nav: ['Stream', 'Library', 'Upload'], hero: 'Toshkent Electronic & Lo-Fi Mix', sub: 'Mustaqil ijrochilar, podkastlar va jonli toʻlqinlar', cards: ['Midnight Silk · 3:42', 'Samarkand Echo · 4:18', 'Neon Rain · 2:55', 'Lo-Fi Coding · 5:10', 'Deep Space · 4:04', 'Sunset Drive · 3:29'] }
};

function drawExtraSite(i) {
  const [name, desc, tpl, bg, fg, ac] = S[i];
  const bd = BRAND_DATA[name] || {};
  const dark = ['#000000', '#0a0a0a', '#08090a', '#0a2540', '#0d0d0d', '#0b162c', '#0e0e10', '#101827', '#121212', '#131314', '#1b2838', '#1e1e1e', '#1f1e1d', '#212121', '#313338', '#002e25'].includes(bg);
  const cardBg = dark ? 'rgba(255,255,255,0.06)' : '#ffffff';
  const softBg = dark ? 'rgba(255,255,255,0.04)' : '#f4f5f7';
  const lineCol = dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.09)';
  const mutCol = dark ? 'rgba(255,255,255,0.64)' : 'rgba(0,0,0,0.58)';

  rc(0, 0, 400, 1200, bg);
  const hdrBg = (name === 'Booking.com' ? '#003580' : name === 'Kun.uz' ? '#1b2f6a' : name === 'OLX.uz' ? '#002f34' : name === 'Uzum Market' ? '#7000ff' : name === 'BBC' ? '#bb1919' : name === 'CNN' ? '#cc0000' : (dark ? 'rgba(255,255,255,0.04)' : '#ffffff'));
  const hdrFg = (hdrBg !== '#ffffff') ? '#ffffff' : fg;
  rc(0, 0, 400, 52, hdrBg);
  rc(0, 52, 400, 1, lineCol);
  dot(24, 26, 11, ac === hdrBg ? '#ffffff' : ac);
  T(name[0].toUpperCase(), 24, 30, 11, '#ffffff', 800, 0, 'center');
  T(name, 42, 32, 15, hdrFg, 800);
  (bd.nav || ['Home', 'Explore', 'Pro']).slice(0, 3).forEach((nv, k) => {
    T(nv, 178 + k * 68, 31, 10, hdrFg === '#ffffff' ? 'rgba(255,255,255,0.82)' : mutCol, 600);
  });

  if (tpl === 'ai') {
    rr(14, 68, 372, 118, 14, softBg);
    rst(14, 68, 372, 118, 14, lineCol, 1);
    dot(38, 96, 12, ac);
    T('AI', 38, 100, 9.5, '#fff', 800, 0, 'center');
    T(bd.hero || name, 58, 101, 16, fg, 700);
    W(bd.sub || desc, 24, 124, 350, 11, mutCol, 15, 2);
    rr(24, 154, 134, 22, 11, ac);
    T('Yangi suhbat +', 91, 169, 10, '#fff', 700, 0, 'center');

    rr(72, 206, 314, 48, 14, ac);
    W(bd.q1 || 'Yangi loyiha yaratish', 86, 226, 286, 11, '#fff', 15, 2, 600);

    rr(14, 270, 372, 250, 14, cardBg);
    rst(14, 270, 372, 250, 14, lineCol, 1);
    dot(32, 294, 8, ac);
    T(name + ' javobi', 48, 298, 11, fg, 700);
    W(bd.a1 || desc, 24, 320, 350, 11.5, fg, 16, 2);
    rr(24, 360, 352, 118, 10, dark ? '#0b0d12' : '#181a20');
    T('const app = createStudio({ engine: "WebGL", fps: 60 });', 34, 386, 9.5, '#a99aff', 500, 'Consolas,monospace');
    T('await app.renderScreens(50);', 34, 406, 9.5, '#7ee787', 500, 'Consolas,monospace');
    T('// Tayyor · 0 xato' + (TK % 2 ? ' _' : ''), 34, 426, 9.5, '#9aa0a6', 400, 'Consolas,monospace');
    T('Nusxalash   ↺ Qayta   👍', 24, 502, 10, mutCol, 600);

    const cards = bd.cards || ['Tezkor', 'Aqlli', 'Kod', 'Tahlil'];
    cards.forEach((c, k) => {
      const cx = 14 + (k % 2) * 190, cy = 540 + Math.floor(k / 2) * 116;
      rr(cx, cy, 182, 104, 12, cardBg);
      rst(cx, cy, 182, 104, 12, lineCol, 1);
      dot(cx + 22, cy + 26, 10, ac);
      T(c, cx + 16, cy + 58, 12.5, fg, 700);
      L(cx + 16, cy + 72, 146, 2, 12, lineCol);
    });

    rr(14, 786, 372, 330, 14, cardBg);
    rst(14, 786, 372, 330, 14, lineCol, 1);
    T('Oxirgi jarayonlar', 28, 814, 13, fg, 700);
    for (let r = 0; r < 5; r++) {
      const ry = 832 + r * 54;
      rc(28, ry, 344, 1, lineCol);
      dot(36, ry + 26, 5, r === 0 ? ac : mutCol);
      T(name + ' Session #' + (104 - r), 52, ry + 24, 11.5, fg, 600);
      T((r + 1) * 4 + ' daq oldin', 368, ry + 24, 9.5, mutCol, 400, 0, 'right');
      T('Muvaffaqiyatli yakunlandi • 100%', 52, ry + 40, 9.5, mutCol);
    }
    rr(14, 1134, 372, 46, 23, softBg);
    rst(14, 1134, 372, 46, 23, lineCol, 1);
    T('Savolingizni yozing...', 32, 1162, 11.5, mutCol);
    dot(362, 1157, 15, ac);
    T('↑', 362, 1162, 13, '#fff', 700, 0, 'center');
    return;
  }

  if (tpl === 'design') {
    rr(14, 68, 372, 150, 16, softBg);
    rst(14, 68, 372, 150, 16, lineCol, 1);
    T(bd.hero || name, 28, 108, 19, fg, 800);
    W(bd.sub || desc, 28, 134, 344, 11, mutCol, 16, 2);
    ['UI/UX', '3D Art', 'Branding', 'Motion'].forEach((tg, k) => {
      rr(28 + k * 84, 174, 76, 24, 12, k === 0 ? ac : cardBg);
      rst(28 + k * 84, 174, 76, 24, 12, k === 0 ? ac : lineCol, 1);
      T(tg, 66 + k * 84, 190, 9.5, k === 0 ? '#fff' : fg, 700, 0, 'center');
    });
    const items = bd.items || ['Konsept 01', 'Konsept 02', 'Konsept 03', 'Konsept 04', 'Konsept 05', 'Konsept 06'];
    items.forEach((it, k) => {
      const cx = 14 + (k % 2) * 190, cy = 236 + Math.floor(k / 2) * 308;
      rr(cx, cy, 182, 294, 14, cardBg);
      rst(cx, cy, 182, 294, 14, lineCol, 1);
      pic(cx + 8, cy + 8, 166, 210, i * 7 + k * 3 + 2);
      T(it, cx + 12, cy + 242, 12, fg, 700);
      av(cx + 22, cy + 268, 10, i + k);
      T('Studio Pro', cx + 38, cy + 272, 10, mutCol, 600);
      T('♥ ' + (140 + k * 37 + (TK % 5)), cx + 170, cy + 272, 9.5, ac, 700, 0, 'right');
    });
    return;
  }

  if (tpl === 'saas' || tpl === 'fintech') {
    const hg = lg(14, 68, 386, 260, [ac, dark ? '#161b2e' : '#0f172a']);
    rr(14, 68, 372, 194, 18, hg);
    T(name.toUpperCase(), 30, 98, 10, 'rgba(255,255,255,0.75)', 700);
    W(bd.hero || name, 30, 126, 336, 22, '#ffffff', 26, 2, 800);
    W(bd.sub || desc, 30, 186, 336, 11, 'rgba(255,255,255,0.82)', 15, 2);
    rr(30, 222, 118, 26, 13, '#ffffff');
    T('Boshlash →', 89, 239, 10, '#111111', 700, 0, 'center');

    if (bd.val) {
      rr(14, 278, 372, 142, 14, cardBg);
      rst(14, 278, 372, 142, 14, lineCol, 1);
      T('Balans / Koʻrsatkich', 28, 304, 10.5, mutCol, 600);
      T(bd.val, 28, 342, 26, fg, 800);
      rr(280, 314, 90, 24, 12, ac);
      T(bd.delta || '+18%', 325, 330, 10, '#fff', 700, 0, 'center');
      for (let b = 0; b < 14; b++) {
        const bh = 18 + Math.abs(Math.sin(b * 0.7 + i + TK * 0.3)) * 36;
        rr(28 + b * 24, 404 - bh, 14, bh, 3, b > 9 ? ac : lineCol);
      }
    } else {
      const ms = bd.metrics || ['99.9%', '18ms', '100+'];
      ms.forEach((m, k) => {
        const mx = 14 + k * 126;
        rr(mx, 278, 118, 92, 14, cardBg);
        rst(mx, 278, 118, 92, 14, lineCol, 1);
        T(m, mx + 59, 324, 20, ac, 800, 0, 'center');
        T(['Natija', 'Tezlik', 'Sifat'][k], mx + 59, 348, 10, mutCol, 600, 0, 'center');
      });
    }

    const listY = bd.val ? 436 : 386;
    const rows = bd.rows || bd.logs || ['Tizim faol', 'API tayyor', 'SSL ulangan', '60 FPS render'];
    rr(14, listY, 372, 310, 14, cardBg);
    rst(14, listY, 372, 310, 14, lineCol, 1);
    T('Tizim holati & Modullar', 28, listY + 28, 13, fg, 700);
    rows.forEach((rw, k) => {
      const ry = listY + 48 + k * 60;
      rr(26, ry, 348, 48, 10, softBg);
      dot(44, ry + 24, 5, ac);
      T(rw, 58, ry + 28, 11, fg, 600);
    });

    pic(14, listY + 328, 372, 210, i * 5 + 4);
    rr(14, listY + 556, 372, 190, 14, cardBg);
    rst(14, listY + 556, 372, 190, 14, lineCol, 1);
    T(name + ' — Ishonchli yechim', 28, listY + 588, 14, fg, 700);
    L(28, listY + 608, 330, 5, 22, lineCol);
    return;
  }

  if (tpl === 'market' || tpl === 'travel') {
    rr(14, 66, 372, 38, 19, softBg);
    rst(14, 66, 372, 38, 19, lineCol, 1);
    mag(34, 85, 14, mutCol);
    T(name + ' da qidirish...', 52, 90, 11, mutCol);
    rr(298, 71, 82, 28, 14, ac);
    T('Topish', 339, 89, 10, '#fff', 700, 0, 'center');

    const hg = lg(14, 118, 386, 226, [ac, dark ? '#1f2937' : '#2d1b69']);
    rr(14, 118, 372, 112, 16, hg);
    W(bd.hero || name, 28, 152, 340, 17, '#ffffff', 22, 2, 800);
    T(bd.sub || desc, 28, 206, 10.5, 'rgba(255,255,255,0.85)');

    const items = bd.items || [['Mahsulot 1', '450 000', '4.9'], ['Mahsulot 2', '890 000', '4.8'], ['Mahsulot 3', '1 200 000', '4.9'], ['Mahsulot 4', '640 000', '4.7']];
    const cols = tpl === 'travel' ? 1 : 2;
    items.forEach((it, k) => {
      if (cols === 1) {
        const cy = 248 + k * 232;
        rr(14, cy, 372, 218, 14, cardBg);
        rst(14, cy, 372, 218, 14, lineCol, 1);
        pic(22, cy + 8, 356, 134, i * 6 + k);
        T(it[0], 26, cy + 166, 13.5, fg, 700);
        T(it[1], 26, cy + 190, 14, ac, 800);
        rr(290, cy + 168, 82, 26, 8, ac);
        T(it[2], 331, cy + 185, 10.5, '#fff', 700, 0, 'center');
      } else {
        const cx = 14 + (k % 2) * 190, cy = 248 + Math.floor(k / 2) * 308;
        rr(cx, cy, 182, 294, 14, cardBg);
        rst(cx, cy, 182, 294, 14, lineCol, 1);
        pic(cx + 8, cy + 8, 166, 156, i * 9 + k * 3);
        W(it[0], cx + 12, cy + 186, 158, 11.5, fg, 15, 2, 600);
        T(it[1], cx + 12, cy + 230, 14, fg, 800);
        T('★ ' + it[2], cx + 12, cy + 250, 10, '#f59e0b', 700);
        rr(cx + 12, cy + 258, 158, 26, 8, ac);
        T('Tanlash', cx + 91, cy + 275, 10, '#fff', 700, 0, 'center');
      }
    });
    return;
  }

  if (tpl === 'news' || tpl === 'edu') {
    rr(14, 68, 372, 290, 16, cardBg);
    rst(14, 68, 372, 290, 16, lineCol, 1);
    pic(22, 76, 356, 174, i * 5 + 1);
    rr(32, 86, 94, 22, 11, ac);
    T(tpl === 'news' ? 'ASOSIY XABAR' : 'TOP KURS', 79, 101, 9, '#fff', 800, 0, 'center');
    W(bd.hero || name, 24, 274, 350, 15, fg, 20, 2, 800);
    T(bd.sub || desc, 24, 336, 10.5, mutCol);

    const list = bd.stories || bd.rows || [];
    list.forEach((st, k) => {
      const sy = 376 + k * 158;
      rr(14, sy, 372, 144, 14, cardBg);
      rst(14, sy, 372, 144, 14, lineCol, 1);
      pic(24, sy + 16, 106, 112, i * 4 + k * 5);
      W(st[0], 144, sy + 36, 228, 12.5, fg, 17, 3, 700);
      T(st[1] || desc, 144, sy + 102, 10, mutCol);
      rr(144, sy + 112, 82, 20, 10, softBg);
      T(st[2] || 'Batafsil', 185, sy + 126, 9.5, ac, 700, 0, 'center');
    });
    return;
  }

  rr(14, 68, 372, 240, 16, cardBg);
  rst(14, 68, 372, 240, 16, lineCol, 1);
  pic(14, 68, 372, 174, i * 7 + 3);
  dot(200, 155, 24, ac);
  tri(193, 143, 24, '#fff');
  W(bd.hero || name, 26, 266, 348, 14, fg, 18, 2, 800);
  T(bd.sub || desc, 26, 294, 10.5, mutCol);
  (bd.cards || ['1', '2', '3', '4', '5', '6']).forEach((cd, k) => {
    const cx = 14 + (k % 2) * 190, cy = 326 + Math.floor(k / 2) * 282;
    rr(cx, cy, 182, 268, 14, cardBg);
    rst(cx, cy, 182, 268, 14, lineCol, 1);
    pic(cx + 8, cy + 8, 166, 196, i * 8 + k * 2);
    rr(cx + 16, cy + 16, 48, 18, 9, ac);
    T(name === 'Twitch' ? 'LIVE' : name === 'Steam' ? '-50%' : 'TOP', cx + 40, cy + 29, 8.5, '#fff', 800, 0, 'center');
    W(cd, cx + 12, cy + 228, 158, 12, fg, 16, 2, 700);
  });
}
let BG,FG,AC;
const LAY={
google(){let x=14;[...'Google'].forEach((c,k)=>{T(c,x,42,28,['#4285f4','#ea4335','#fbbc05','#4285f4','#34a853','#ea4335'][k],700);x+=M(c,28,700)});
 rr(108,16,226,38,19,'#fff');rst(108,16,226,38,19,'#dfe1e5',1.2);T('toshkent ob-havo',124,40,14,'#202124');if(TK%2)ln(125+M('toshkent ob-havo',14),27,125+M('toshkent ob-havo',14),43,'#202124',1.2);mag(316,35,16,'#4285f4');av(368,36,14,3);
 ['Hammasi','Rasmlar','Videolar','Yangiliklar','Xaritalar'].forEach((t,k)=>T(t,16+k*72,86,13,k?'#5f6368':'#1a73e8'));rc(14,92,56,3,'#1a73e8');rc(0,95,400,1,'#dadce0');
 T('Taxminan 2 140 000 000 ta natija (0,38 soniya)',16,118,11,'#70757a');
 rr(14,130,372,128,10,'#fff');rst(14,130,372,128,10,'#dadce0');T('Toshkent, Oʻzbekiston',28,152,12,'#70757a');T('9°C',28,196,38,'#202124');T('Qisman bulutli',28,220,12,'#202124');T('Namlik: 62%   Shamol: 7 km/s',28,240,10,'#70757a');
 ['Shan','Yak','Dush','Sesh','Chor'].forEach((d,k)=>{const bx=186+k*42;T(d,bx,152,10,'#70757a',400,0,'center');dot(bx,178,9,k%2?'#bdc1c6':'#fbbc05');T((10-k)+'°',bx,212,11,'#202124',600,0,'center');T((3-k)+'°',bx,228,11,'#70757a',400,0,'center')});
 [['Gismeteo','gismeteo.uz › toshkent','Toshkent ob-havo — Gismeteo','Toshkentda bugungi ob-havo, soatlik va 10 kunlik prognoz. Harorat, yogʻingarchilik, shamol tezligi va namlik.'],
 ['Oʻzgidromet','hydromet.uz','Ob-havo — Oʻzgidromet','Rasmiy ob-havo maʼlumotlari: Toshkent shahri va viloyati uchun ertangi va haftalik bashorat.'],
 ['Vikipediya','uz.wikipedia.org › wiki › Toshkent','Toshkent — Vikipediya','Toshkent — Oʻzbekiston poytaxti va eng yirik shahri. Iqlimi keskin kontinental, yozi issiq va quruq.'],
 ['AccuWeather','accuweather.com › uz','Toshkent — AccuWeather','Toshkentda 7 kunlik ob-havo prognozi, radar xaritasi va ogohlantirishlar.'],
 ['Kun.uz','kun.uz › ob-havo','Ob-havo: bu hafta sovuq havo kutilmoqda','Gidrometeorologiya xizmati maʼlumotlariga koʻra, hafta davomida harorat 5–9 darajagacha pasayadi.'],
 ['Windy','windy.com','Windy: shamol, toʻlqin va ob-havo xaritasi','Jonli shamol xaritasi, bulutlar, yogʻingarchilik va harorat. Dunyo boʻylab prognozlar.']].forEach((r,k)=>{const y=282+k*104;dot(24,y+8,9,'#f1f3f4');T(r[0][0],24,y+12,10,'#5f6368',700,0,'center');T(r[0],40,y+8,12,'#202124');T(r[1],40,y+22,10.5,'#4d5156');T(r[2],16,y+46,17,'#1a0dab');W(r[3],16,y+66,368,12.5,'#4d5156',17,2)});
 rr(14,910,372,176,10,'#fff');rst(14,910,372,176,10,'#dadce0');T('Odamlar shuningdek soʻrashadi',28,936,14,'#202124',600);
 ['Toshkentda eng sovuq oy qaysi?','Ertaga yomgʻir yogʻadimi?','Toshkent iqlimi qanday?','Qaysi oyda Toshkentga borgan yaxshi?'].forEach((q,k)=>{ln(14,950+k*34,386,950+k*34,'#ebebeb');T(q,28,974+k*34,13,'#202124');T('⌄',364,974+k*34,14,'#5f6368')});
 let px=110;[...'Goooooogle'].forEach((c,k)=>{T(c,px,1132,24,k==0?'#4285f4':k==9?'#ea4335':k==8?'#34a853':k==7?'#4285f4':k==1?'#ea4335':k==2?'#fbbc05':k==3?'#4285f4':'#ea4335',700);px+=M(c,24,700)});
 for(let k=1;k<=10;k++)T(''+k,100+k*20,1162,12,k==1?'#202124':'#1a0dab')},
yt(){bars(14,22,'#fff');rr(46,14,28,20,6,'#f00');tri(55,19,10,'#fff');T('YouTube',80,31,17,'#fff',700);
 rr(150,10,160,30,15,'#121212');rst(150,10,160,30,15,'#303030');T('Qidirish',166,30,12,'#888');rr(310,10,38,30,15,'#272727');mag(328,25,16,'#fff');av(370,25,13,5);
 let cx=66;['Hammasi','Musiqa','Jonli','Oʻyinlar','Texnologiya','Oshxona'].forEach((t,k)=>{const w=M(t,11.5,600)+20;rr(cx,56,w,26,8,k?'#272727':'#fff');T(t,cx+10,73,11.5,k?'#fff':'#0f0f0f',600);cx+=w+8});
 [['⌂','Bosh sahifa'],['▶','Shorts'],['☰','Obunalar'],['▣','Kutubxona'],['⟲','Tarix']].forEach((q,k)=>{T(q[0],30,118+k*58,18,'#fff',400,0,'center');T(q[1],30,136+k*58,8,'#fff',400,0,'center')});
 [['Toshkentdan Samarqandga yangi tezyurar poyezd: toʻliq sharh','Kun.uz','1,2 mln koʻrish • 3 kun oldin','12:48'],['JavaScript 2026 — nimalar yangilandi?','Dasturchi TV','384 ming koʻrish • 1 hafta oldin','24:10'],['Eng yaxshi 10 ta oʻzbek qoʻshigʻi — Mix','Music UZ','5,6 mln koʻrish • 2 oy oldin','1:02:35'],['30 kunda ingliz tilini oʻrganish: aniq reja','Til Akademiya','921 ming koʻrish • 4 oy oldin','18:22']].forEach((v,k)=>{const y=98+k*254;pic(64,y,328,184,k*3+1);rr(352,y+160,34,16,4,'#000d');T(v[3],369,y+172,10,'#fff',600,0,'center');if(k==1){rc(64,y+181,328,3,'#444');rc(64,y+181,140+(TK*9)%170,3,'#f00')}if(k==0){rr(70,y+8,50,18,4,'#f00');T('JONLI',99,y+21,9,'#fff',700,0,'center');if(TK%2)dot(77,y+17,2.5,'#fff')}
  av(76,y+206,14,k+2);W(v[0],100,y+204,288,14,'#fff',18,2,600);T(v[1]+'  ✓',100,y+244,11.5,'#aaa');T(v[2],100,y+259,11.5,'#aaa')})},
ig(){T('Instagram',14,40,28,'#262626','italic 600','"Brush Script MT","Segoe Script",cursive');heart(340,30,18,'#262626');bub(372,30,18,'#262626');rc(0,52,400,1,'#dbdbdb');
 ['Hikoyangiz','aziz_dev','dilnoza.k','toshkent.eats','travel_uz','sardor.fit'].forEach((n,k)=>{const x=34+k*66,gr=g.createLinearGradient(x-26,82-26,x+26,82+26);gr.addColorStop(0,'#f9ce34');gr.addColorStop(.5,'#ee2a7b');gr.addColorStop(1,'#6228d7');g.strokeStyle=k?gr:'#c7c7c7';g.lineWidth=2.5;g.beginPath();g.arc(x,82,25,0,7);g.stroke();av(x,82,21,k+4);T(n.slice(0,10),x,124,10,'#262626',400,0,'center')});
 [['toshkent.eats','Chilonzor, Toshkent','12 483','Bugungi tushlik: palov va achchiq-chuchuk 😍 #toshkent #palov','214'],['travel_uz','Chimyon togʻlari','48 920','Tong otishi togʻlarda — buni koʻrish kerak! 🏔','1 032'],['aziz_dev','Toshkent','3 207','Yangi loyiha ustida ishlayapman 💻 #dev','58']].forEach((p,k)=>{const y=140+k*500;av(28,y+22,15,k+6);T(p[0],52,y+20,12.5,'#262626',700);T(p[1],52,y+34,10.5,'#262626');T('•••',364,y+26,14,'#262626',700);pic(0,y+48,400,330,k*4+2);
  heart(24,y+402,20,'#ed4956',1);bub(62,y+402,22,'#262626');ln(90,y+412,110,y+394,'#262626',1.7);ln(110,y+394,92,y+394,'#262626',1.7);rst(362,y+392,14,20,2,'#262626',1.6);
  T((k==0?(12483+TK*7).toLocaleString('en').replace(/,/g,' '):p[2])+' ta layk',14,y+438,12.5,'#262626',700);const e=W(p[0]+'  '+p[3],14,y+456,372,12.5,'#262626',16,2);T('Barcha '+p[4]+' ta izohni koʻrish',14,e+12,12,'#8e8e8e');T('2 SOAT OLDIN',14,e+30,9.5,'#8e8e8e')})},
wiki(){rc(0,0,92,1200,'#f6f6f6');rc(92,0,1,1200,'#a7d7f9');dot(46,38,22,'#d8d8d8');T('W',46,47,26,'#555',400,'Georgia,serif','center');T('VIKIPEDIYA',46,76,8,'#333',700,0,'center');T('Erkin ensiklopediya',46,86,7,'#555',400,0,'center');
 ['Bosh sahifa','Hozirgi voqealar','Tasodifiy maqola','Haqida','Aloqa','Xayriya','Yordam','Hamjamiyat'].forEach((t,k)=>T(t,10,120+k*22,10,'#0645ad'));
 T('Maqola',104,28,11,'#202122',600);T('Munozara',148,28,11,'#0645ad');T('Oʻqish',250,28,11,'#202122',600);T('Tahrirlash',286,28,11,'#0645ad');T('Tarix',340,28,11,'#0645ad');rc(92,34,308,1,'#a7d7f9');
 rr(300,44,88,18,2,'#fff');rst(300,44,88,18,2,'#a2a9b1');T('Qidirish',308,57,9,'#72777d');
 T('Toshkent',104,98,28,'#000',400,'Georgia,"Linux Libertine",serif');rc(104,106,288,1,'#a2a9b1');T('Vikipediya, erkin ensiklopediya',104,122,10,'#54595d');T('Oxirgi tahrir: '+(5+TK*3%55)+' soniya oldin',392,122,8,'#72777d',400,0,'right');
 rc(296,134,96,236,'#f8f9fa');rst(296,134,96,236,0,'#a2a9b1');rc(296,134,96,18,'#cedff2');T('Toshkent',344,147,10,'#000',700,0,'center');pic(302,158,84,56,15);
 [['Mamlakat','Oʻzbekiston'],['Tashkil topgan','III asr (m.a.)'],['Maydoni','448 km²'],['Aholisi','2 956 384'],['Vaqt zonasi','UTC+5'],['Pochta indeksi','100000'],['Telefon kodi','+998 71']].forEach((r,k)=>{T(r[0],302,232+k*20,8.5,'#202122',700);T(r[1],302,243+k*20,8.5,'#0645ad')});
 W('Toshkent — Oʻzbekiston Respublikasining poytaxti va mamlakatning eng yirik shahri. Aholisi 2,9 milliondan ortiq. Shahar Chirchiq daryosi vodiysida, Tyan-Shan togʻ etaklarida joylashgan. Toshkent Markaziy Osiyodagi eng katta shaharlardan biri hisoblanadi.',104,146,184,11,'#202122',16.5);
 W('Shahar tarixi 2200 yildan ortiq vaqtga borib taqaladi. U Buyuk Ipak yoʻlidagi muhim savdo markazi boʻlgan.',104,238,184,11,'#202122',16.5);
 rr(104,322,100,76,0,'#f8f9fa');rst(104,322,100,76,0,'#a2a9b1');T('Mundarija',154,337,10,'#000',700,0,'center');['1 Tarix','2 Geografiya','3 Iqlim','4 Aholi'].forEach((t,k)=>T(t,112,352+k*12,9,'#0645ad'));
 W('Toshkent xalqaro metro tizimiga ega boʻlgan Markaziy Osiyodagi birinchi shahar boʻldi. U siyosiy, iqtisodiy va madaniy markaz hisoblanadi.',104,414,288,11,'#202122',16.5);
 [['Tarix','Toshkent qadimiy Chach va Shosh nomlari bilan maʼlum. VIII asrda arablar tomonidan zabt etildi, keyinchalik Temuriylar davrida gullab-yashnadi. XIX asrda Rossiya imperiyasi tarkibiga kirdi.'],['Geografiya','Shahar dengiz sathidan 440–480 metr balandlikda joylashgan. Chirchiq daryosi va Anhor kanali shahar boʻylab oqib oʻtadi.'],['Iqlim','Iqlimi keskin kontinental: yoz issiq va quruq, qish nisbatan sovuq va nam. Iyul oyining oʻrtacha harorati +27 °C.'],['Aholi','2020-yil maʼlumotlariga koʻra aholi soni 2,9 milliondan oshgan. Aholining aksariyati oʻzbeklar, shuningdek ruslar, tatarlar, koreyslar yashaydi.'],['Iqtisodiyot','Toshkent mamlakat yalpi ichki mahsulotining katta qismini beradi. Mashinasozlik, yengil sanoat, moliya va axborot texnologiyalari rivojlangan.']].forEach((s,k)=>{const y=470+k*140;T(s[0],104,y,20,'#000',400,'Georgia,serif');rc(104,y+6,288,1,'#a2a9b1');T('[tahrirlash]',350,y,8.5,'#0645ad',400,0,'right');W(s[1],104,y+26,288,11,'#202122',16.5,5)});
 T('Manbalar',104,1176,18,'#000',400,'Georgia,serif');rc(104,1182,288,1,'#a2a9b1')},
amz(){rc(0,0,400,56,'#131921');T('amazon',14,32,24,'#fff',700);g.strokeStyle='#ff9900';g.lineWidth=2.5;g.beginPath();g.arc(50,28,22,.35,1.2);g.stroke();T('Yetkazish: Toshkent',112,22,9,'#ccc');T('📍 Manzilni tanlang',112,36,10,'#fff',700);
rc(0,56,400,30,'#232f3e');['☰ Hammasi','Bugungi takliflar','Mijozlar xizmati','Roʻyxatlar'].forEach((t,k)=>T(t,10+[0,62,140,222][k],75,11,'#fff',k?400:700));
rr(210,6,126,20,0,'#fff');T('Amazon.com qidirish',216,20,9,'#555');rc(336,6,22,20,'#febd69');mag(347,16,12,'#131921');T('Savat',376,22,10,'#fff',700,0,'center');
 const hg=g.createLinearGradient(0,92,400,192);hg.addColorStop(0,'#e3ecf0');hg.addColorStop(1,'#b4c6d1');rc(0,92,400,100,hg);T('Shop smart.',20,128,24,'#0f1111',700);T('Live better.',20,152,24,'#0f1111',700);{const ss=7394-TK,z=n=>String(n).padStart(2,'0');T('Tugashiga: '+z(Math.floor(ss/3600))+':'+z(Math.floor(ss%3600/60))+':'+z(ss%60),122,176,10,'#c45500',700)}rr(20,162,90,20,4,'#ff9900');T('Hozir xarid qilish',65,176,9.5,'#111',700,0,'center');g.strokeStyle='#161616';g.lineWidth=7;g.beginPath();g.arc(312,148,32,Math.PI,0);g.stroke();rr(276,144,16,38,7,'#1b1b1b');rr(332,144,16,38,7,'#1b1b1b');rc(340,60+100,0,0,'#000');rr(344,156,44,32,3,'#b98a54');rr(344,156,44,8,2,'#cda46c');g.strokeStyle='#ff9900';g.lineWidth=2.5;g.beginPath();g.arc(366,170,9,.3,2.8);g.stroke();gl2(285,152,10,'rgba(255,255,255,.35)');
 [['Simsiz quloqchin Pro X, shovqinni yoʻqotish','4.6','12 483','59','99'],['Aqlli soat Series 8, 45mm GPS','4.4','8 920','199','00'],['Noutbuk 15.6" Full HD, 16GB RAM','4.5','3 214','649','99'],['Elektr choynak 1.7L zanglamas poʻlat','4.7','25 031','24','95'],['Mexanik klaviatura RGB, shovqinsiz','4.3','5 677','45','99'],['Portativ SSD 1TB USB-C','4.8','41 902','89','99'],['Robot changyutgich, Wi-Fi','4.2','9 106','179','00'],['Sport krossovkalar erkaklar uchun','4.5','18 340','54','95']].forEach((p,k)=>{const x=8+(k%2)*196,y=204+Math.floor(k/2)*270;rr(x,y,188,262,4,'#fff');rc(x+8,y+8,172,118,'#f7f7f7');pic(x+30,y+14,128,106,k*5+3);W(p[0],x+10,y+144,168,11.5,'#0f1111',15,2);
  T('★★★★★'.slice(0,Math.round(+p[1])),x+10,y+182,11,'#ffa41c');T(p[1]+'  ('+p[2]+')',x+68,y+182,10,'#007185');T('$',x+10,y+206,10,'#0f1111');T(p[3],x+18,y+210,22,'#0f1111',500);T(p[4],x+18+M(p[3],22,500)+1,y+201,10,'#0f1111',500);T('✓prime',x+10,y+226,10,'#00a8e1',700);rr(x+10,y+234,168,20,10,'#ffd814');T('Savatga qoʻshish',x+94,y+248,10,'#0f1111',500,0,'center')})},
nf(){pic(0,0,400,330,41);const hg=g.createLinearGradient(0,150,0,330);hg.addColorStop(0,'#14141400');hg.addColorStop(1,'#141414');rc(0,150,400,180,hg);const tg=g.createLinearGradient(0,0,0,60);tg.addColorStop(0,'#000c');tg.addColorStop(1,'#0000');rc(0,0,400,60,tg);
 T('NETFLIX',14,34,24,'#e50914',900,'Arial Narrow,Arial,sans-serif');T('Bosh sahifa',110,30,11,'#fff',600);T('Seriallar',172,30,11,'#e5e5e5');T('Filmlar',224,30,11,'#e5e5e5');mag(348,25,16,'#fff');av(376,26,12,8);
 rr(20,198,18,18,2,'#e50914');T('N',29,212,13,'#fff',900,0,'center');T('SERIAL',44,211,9,'#ddd',700);T('Qorongʻu Shahar',20,250,30,'#fff',900);T('#2 Bugun Oʻzbekistonda eng koʻp koʻrilgan',20,270,10,'#fff',600);rr(20,282,70,26,4,'#fff');tri(30,289,12,'#000');T('Ijro',50,300,12,'#000',700);rr(98,282,100,26,4,'#6d6d6eb3');T('ⓘ Batafsil',148,300,11.5,'#fff',700,0,'center');rc(20,318,360,2,'#ffffff40');rc(20,318,360*((TK%20)/20),2,'#e50914');
 const tt=['Qorongʻu Shahar','Sarhad','Oxirgi Qirol','Tun Shifokori','Choʻl Sirlari','Uchinchi Kun','Soya','Quyosh Yoʻli','Temir Yurak','Olis Sohil','Yoʻqolgan Yil','Barcha Yoʻllar'];
 const poster=(x,y,w,h,s)=>{pic(x,y,w,h,s*7);const bg=g.createLinearGradient(0,y+h*.5,0,y+h);bg.addColorStop(0,'#0000');bg.addColorStop(1,'#000d');rc(x,y+h*.5,w,h*.5,bg);T('N',x+5,y+14,12,'#e50914',900);W(tt[s%12],x+6,y+h-14,w-10,11,'#fff',12,2,800)};
 ['Hozir mashhur','Seriallar','Siz uchun tanlangan','Yangi va tez orada'].forEach((t,r)=>{const y=350+r*210;if(r==1){T('Oʻzbekistonda Top 10',14,y,14,'#e5e5e5',700);for(let k=0;k<3;k++){const x=14+k*122;g.font='900 100px Arial';g.strokeStyle='#777';g.lineWidth=3;g.strokeText(''+(k+1),x-4,y+150);poster(x+52,y+14,70,126,k+r*3+2)}return}
  T(t,14,y,14,'#e5e5e5',700);for(let k=0;k<4;k++)poster(14+k*122,y+14,114,166,k+r*3);T('›',388,y+100,26,'#fff',700,0,'center')})},
rd(){rc(0,0,400,46,'#fff');dot(24,23,13,'#ff4500');T('reddit',44,31,20,'#ff4500',700);rr(120,9,170,28,14,'#f6f7f8');rst(120,9,170,28,14,'#edeff1');mag(138,23,14,'#878a8c');T('Reddit qidirish',150,28,11,'#878a8c');rr(300,10,40,26,13,'#0079d3');T('Kirish',320,27,10,'#fff',700,0,'center');
 const bg=g.createLinearGradient(0,46,400,110);bg.addColorStop(0,'#33a8ff');bg.addColorStop(1,'#0079d3');rc(0,46,400,56,bg);rc(0,102,400,48,'#fff');dot(40,104,24,'#fff');dot(40,104,21,'#ff4500');T('r/',40,111,18,'#fff',700,0,'center');T('r/uzbekistan',74,124,17,'#1c1c1c',700);T('r/uzbekistan • 482 ming aʼzo • 1,2 ming onlayn',74,140,9.5,'#7c7c7c');rr(318,114,64,24,12,'#0079d3');T('Qoʻshilish',350,130,10,'#fff',700,0,'center');
 [['r/uzbekistan','u/toshkentlik_99','5 soat','Toshkentda yangi metro liniyasi qachon ochiladi? Rasmiy maʼlumotlar','12.4k','387','Qurilish ishlari rejadagi muddatga mos ketayotgani aytilgan, ammo aniq sana hali eʼlon qilinmagan. Kim biladi?'],['r/programming','u/dev_null','8 soat','Men 3 oy davomida Rust oʻrgandim: xatolar va xulosalar','8.1k','642',''],['r/AskReddit','u/mehmon_2024','11 soat','Qaysi odat hayotingizni eng koʻp oʻzgartirdi?','31.7k','9.2k',''],['r/pics','u/tog_odami','1 kun','Bugun togʻda tong otishi','45.2k','1.1k',''],['r/gaming','u/pixel_sher','2 kun','Yangi oʻyin trailerida 12 ta yashirin eslatma topildi','6.3k','544','Kadrma-kadr tahlil qildim, mana roʻyxat.']].forEach((p,k)=>{const yo=[160,320,460,580,890][k],hh=[150,130,110,300,150][k];
  rr(12,yo,376,hh,4,'#fff');rc(12,yo,40,hh,'#f8f9fa');T('▲',32,yo+26,14,k==0?'#ff4500':'#878a8c',400,0,'center');T(k==0?((12400+TK*11)/1000).toFixed(1)+'k':p[4],32,yo+46,10.5,k==0?'#ff4500':'#1c1c1c',700,0,'center');T('▼',32,yo+66,14,'#878a8c',400,0,'center');
  dot(68,yo+16,8,['#ff4500','#0079d3','#46d160','#ffb000','#7193ff'][k]);T(p[0],82,yo+20,10.5,'#1c1c1c',700);T('• '+p[1]+' • '+p[2]+' oldin',150,yo+20,9,'#787c7e');
  const e=W(p[3],60,yo+42,316,15,'#222',19,3,600);if(k==3)pic(60,e-6,320,150,22);else if(p[6])W(p[6],60,e+2,316,11.5,'#555',16,3);
  const fy=yo+hh-18;bub(70,fy-3,14,'#878a8c');T(p[5]+' izoh',82,fy,10,'#878a8c',700);T('↗ Ulashish',146,fy,10,'#878a8c',700);T('⚑ Saqlash',214,fy,10,'#878a8c',700)});rr(12,1110,376,74,8,'#1c1c1c');T('Biz cookie fayllaridan foydalanamiz',26,1134,11,'#fff',700);W('Tajribangizni yaxshilash va reklamani moslash uchun.',26,1150,230,9.5,'#c8cacb',12,2);rr(268,1128,110,26,13,'#ff4500');T('Hammasini qabul qilish',323,1145,8.5,'#fff',700,0,'center');T('Rad etish',323,1170,9,'#c8cacb',600,0,'center')},
tg(){const names=[['Saqlangan xabarlar','Eslatma: ertaga 10:00 uchrashuv','14:02',0],['Aziz Karimov','Zoʻr! Ertaga koʻrishamiz 👍','13:48',2],['Dasturchilar 🇺🇿','Sardor: build muvaffaqiyatli','13:21',37],['Dilnoza','Rahmat katta!','12:55',0],['Kun.uz','Yangilik: Yangi poezd yoʻnalishi...','12:10',5],['Oila ❤️','Ona: Kechqurun kelasanmi?','11:32',1],['Jasur (ish)','Hisobotni yubordim','Du',0],['Design Team','Madina: Figma havolasi','Du',12],['Bobur','Ha, albatta','Ya',0],['Telegram','Kirish kodi: 48291','Ya',0]];
 rc(0,0,140,1200,'#fff');rc(140,0,1,1200,'#e4e4e4');bars(10,18,'#707579');rr(34,8,98,28,14,'#f4f4f5');T('Qidirish',48,26,11,'#a2acb4');
 for(let k=0;k<19;k++){const n=names[k%10],y=48+k*60;if(k==1)rc(0,y,140,60,'#3390ec');av(26,y+30,20,k%10+1);T(n[0].slice(0,15),52,y+24,11.5,k==1?'#fff':'#000',600);T(n[1].slice(0,18),52,y+42,10,k==1?'#fff':'#707579');T(n[2],134,y+22,8.5,k==1?'#fff':'#707579',400,0,'right');if(n[3])rr(110,y+32,22,16,8,k==1?'#fff':'#c4c9cc');if(n[3])T(''+n[3],121,y+44,9,k==1?'#3390ec':'#fff',700,0,'center')}
 const wp=g.createLinearGradient(141,0,400,1200);wp.addColorStop(0,'#c9ddb0');wp.addColorStop(.5,'#9fc9a2');wp.addColorStop(1,'#d4e2a8');rc(141,0,259,1200,wp);
 rc(141,0,259,48,'#fff');av(166,24,16,2);T('Aziz Karimov',190,22,12,'#000',600);T(TK%3?'yozmoqda'+'.'.repeat(TK%3+1):'onlayn',190,37,9.5,'#3390ec');mag(350,24,16,'#707579');T('⋮',380,29,16,'#707579',700,0,'center');
 rr(250,60,70,18,9,'#0007');T('Bugun',285,73,9.5,'#fff',600,0,'center');
 [[0,'Salom! Ertangi uchrashuv qaysi vaqtga belgilangan edi?','13:40'],[1,'Salom! Soat 10:00 da, ofisda. Hujjatlarni ham olib kel.','13:41'],[0,'Yaxshi, tushundim. Prezentatsiyani tayyorladingmi?','13:44'],[1,'Ha, hozir yuboraman 📎','13:45'],[1,'Mana, koʻrib chiq','13:46'],[0,'Zoʻr! Ertaga koʻrishamiz 👍','13:48'],[1,'Kelishdik. Kechga qadar fikr bildiraman','13:50'],[0,'Rahmat katta!','13:52']].reduce((y,m)=>{const lines=WL(m[1],170,12),h=lines.length*16+22,w=Math.min(206,Math.max(70,Math.max(...lines.map(l=>M(l,12)))+24)),x=m[0]?392-w:150;rr(x,y,w,h,12,m[0]?'#eeffde':'#fff');lines.forEach((l,k)=>T(l,x+10,y+18+k*16,12,'#000'));T(m[2]+(m[0]?' ✓✓':''),x+w-8,y+h-6,8,m[0]?'#4fae4e':'#a0a8ae',400,0,'right');return y+h+8},90);
 rc(141,1146,259,54,'#fff');T('📎',158,1178,16,'#707579');T('Xabar',186,1178,12,'#a2acb4');dot(374,1172,16,'#3390ec');tri(368,1164,14,'#fff')},
gh(){rc(0,0,400,48,'#161b22');rc(0,48,400,1,'#30363d');bars(12,17,'#e6edf3');dot(48,24,13,'#e6edf3');T('GH',48,29,10,'#161b22',900,0,'center');rr(150,11,150,26,6,'#0d1117');rst(150,11,150,26,6,'#30363d');T('Qidirish yoki oʻtish...',160,28,10.5,'#7d8590');T('+',324,29,18,'#e6edf3');av(372,24,12,4);
 rc(0,49,400,92,'#161b22');dot(26,76,10,'#30363d');T('webstudio',44,82,15,'#58a6ff',400);T('/',112,82,15,'#7d8590');T('ui-kit',122,82,15,'#58a6ff',700);rr(166,68,44,18,9,'#0000');rst(166,68,44,18,9,'#30363d');T('Public',188,81,9.5,'#7d8590',500,0,'center');
 [['Watch','24'],['Fork','318'],['★ Star','4.2k']].forEach((b,k)=>{const x=224+k*58,w=k==2?64:52;rr(x,66,w,22,6,'#21262d');rst(x,66,w,22,6,'#30363d');T(b[0]+' '+b[1],x+w/2,81,9.5,'#e6edf3',600,0,'center')});
 ['<> Code','Issues 12','Pull requests 4','Actions','Insights'].forEach((t,k)=>T(t,[14,76,142,246,300][k],128,11,k?'#e6edf3':'#fff',k?400:700));rc(10,134,56,2,'#f78166');
 rr(14,152,86,24,6,'#21262d');rst(14,152,86,24,6,'#30363d');T('⎇ main ▾',57,168,10.5,'#e6edf3',600,0,'center');T('3 branches  14 tags',112,168,10,'#7d8590');rr(310,152,76,24,6,'#238636');T('<> Code ▾',348,168,10.5,'#fff',700,0,'center');
 rr(14,188,372,32,6,'#161b22');rst(14,188,372,32,6,'#30363d');av(30,204,8,3);T('maruf',44,208,10,'#e6edf3',700);T('fix: shader scroll on mobile',92,208,10,'#7d8590');T(TK%6<4?'● Build ishlayapti'+'.'.repeat(TK%3+1):'✓ Build muvaffaqiyatli',380,208,9.5,TK%6<4?'#d29922':'#3fb950',600,0,'right');
 [['📁','.github','ci: update workflow','2 oy'],['📁','src','feat: add Spotify card','3 kun'],['📁','tests','test: snapshot update','1 hafta'],['📄','.gitignore','chore: ignore dist','5 oy'],['📄','LICENSE','Initial commit','1 yil'],['📄','README.md','docs: install guide','2 hafta'],['📄','package.json','build: bump v2.4.1','3 kun']].forEach((f,k)=>{const y=220+k*30;rc(14,y,372,30,k%2?'#0d1117':'#0d1117');rst(14,y,372,30,0,'#30363d');T(f[0],24,y+20,12,'#7d8590');T(f[1],46,y+20,11,'#e6edf3');T(f[2],150,y+20,10,'#7d8590');T(f[3],380,y+20,9.5,'#7d8590',400,0,'right')});
 rr(14,446,372,730,6,'#0d1117');rst(14,446,372,730,6,'#30363d');rc(15,447,370,30,'#161b22');T('README.md',30,466,11,'#e6edf3',600);T('webstudio/ui-kit',30,508,20,'#e6edf3',700);rc(30,516,340,1,'#30363d');
 W('Yengil, tez va qulay React komponentlar toʻplami. Zamonaviy saytlar uchun 40 dan ortiq tayyor element.',30,542,340,12,'#e6edf3',17);
 [['build passing','#238636'],['npm v2.4.1','#0969da'],['MIT','#6e7681']].forEach((b,k)=>{rr(30+k*86,578,80,18,3,b[1]);T(b[0],70+k*86,590,9,'#fff',600,0,'center')});
 T('Oʻrnatish',30,632,15,'#e6edf3',700);rc(30,638,340,1,'#30363d');rr(30,650,340,34,6,'#161b22');T('$ npm install webstudio-ui',42,671,11,'#e6edf3',400,'Consolas,monospace');
 T('Ishlatish',30,720,15,'#e6edf3',700);rc(30,726,340,1,'#30363d');rr(30,738,340,170,6,'#161b22');
 const cd=(y,p)=>{let x=42;p.forEach(q=>{T(q[0],x,y,10.5,q[1],400,'Consolas,monospace');x+=M(q[0],10.5,400,'Consolas,monospace')})};
 cd(760,[['import ','#ff7b72'],['{ Button } ','#e6edf3'],['from ','#ff7b72'],["'webstudio-ui'",'#a5d6ff']]);cd(780,[['// Komponentni chaqirish','#8b949e']]);cd(800,[['export default function ','#ff7b72'],['App','#d2a8ff'],['() {','#e6edf3']]);cd(820,[['  return ','#ff7b72'],['<Button ','#7ee787'],['color','#79c0ff'],['=','#e6edf3'],['"green"','#a5d6ff'],['>','#7ee787']]);cd(840,[['    Yuborish','#e6edf3']]);cd(860,[['  </Button>','#7ee787']]);cd(880,[['}','#e6edf3']]);
 T('Xususiyatlar',30,952,15,'#e6edf3',700);rc(30,958,340,1,'#30363d');['Tailwind bilan mos ishlaydi','TypeScript qoʻllab-quvvatlash','Qorongʻu va yorugʻ mavzu','Mobil qurilmalar uchun optimallashgan'].forEach((t,k)=>{dot(38,982+k*24,2.5,'#e6edf3');T(t,50,986+k*24,11.5,'#e6edf3')});
 T('Hissa qoʻshish',30,1100,15,'#e6edf3',700);rc(30,1106,340,1,'#30363d');W('Pull request yuborishdan oldin CONTRIBUTING.md faylini oʻqing va testlarni ishga tushiring.',30,1128,340,11.5,'#e6edf3',16)},
li(){rc(0,0,400,52,'#fff');rr(12,12,26,26,4,'#0a66c2');T('in',25,32,16,'#fff',700,0,'center');rr(46,12,120,28,4,'#edf3f8');mag(62,27,14,'#666');T('Qidirish',74,30,10.5,'#666');
 [['⌂','Bosh'],['👥','Tarmoq'],['💼','Ishlar'],['✉','Xabar'],['🔔','Bildirish']].forEach((q,k)=>{T(q[0],196+k*42,28,14,'#666',400,0,'center');T(q[1],196+k*42,42,8,'#666',400,0,'center')});rc(0,52,400,1,'#e0dfdc');rr(366,8,16,12,6,'#cc1016');T(''+(3+TK%5),374,17.5,8,'#fff',700,0,'center');
 rr(8,62,384,220,8,'#fff');const bg=g.createLinearGradient(8,62,392,142);bg.addColorStop(0,'#3c6e9e');bg.addColorStop(1,'#a0b4c8');g.save();P(8,62,384,80,8);g.clip();rc(8,62,384,80,bg);g.restore();dot(70,142,44,'#fff');av(70,142,40,12);
 T('Jasur Karimov',24,214,19,'#000',700);T('Senior Software Engineer @ Uzum • Frontend, React, UX',24,232,11.5,'#000');T('Toshkent, Oʻzbekiston • 500+ aloqa',24,248,10.5,'#666');rr(24,256,92,20,10,'#0a66c2');T('+ Bogʻlanish',70,270,10,'#fff',700,0,'center');rr(122,256,70,20,10,'#0000');rst(122,256,70,20,10,'#0a66c2',1.4);T('Xabar',157,270,10,'#0a66c2',700,0,'center');
 [['Dilnoza Rustamova','Product Designer @ Click','2 soat','Bugun jamoamiz bilan yangi mobil ilovani ishga tushirdik! 🚀 Uch oylik mehnat natijasi. Har bir kishiga rahmat!','1 248','86'],['Sardor Yoʻldoshev','HR Manager @ EPAM','1 kun','Biz yangi dasturchilar izlayapmiz! Toshkentda gibrid format, raqobatbardosh maosh. Rezyumeni yuboring 👇','734','41'],['Madina Aliyeva','Data Analyst @ Beeline','3 kun','2026-yil uchun maʼlumotlar tahlili boʻyicha 5 ta asosiy trend haqida qisqacha fikr yozdim.','2 105','132']].reduce((y,p,k)=>{const h=k==1?260:330;rr(8,y,384,h,8,'#fff');av(34,y+30,20,k*3+5);T(p[0],62,y+26,12.5,'#000',700);T(p[1],62,y+40,10,'#666');T(p[2]+' • 🌐',62,y+53,9.5,'#666');const e=W(p[3],20,y+82,360,12,'#000',17,4);if(k!=1)pic(8,e+4,384,150,k*6+7);const ry=y+h-52;T('👍❤️ '+p[4]+'   •   '+p[5]+' izoh',20,ry,10,'#666');rc(20,ry+8,360,1,'#e0dfdc');['👍 Yoqdi','💬 Izoh','🔁 Ulashish','➤ Yuborish'].forEach((t,j)=>T(t,20+j*90,ry+30,10.5,'#666',600));return y+h+8},292)},
sp(){const gr=g.createLinearGradient(0,0,0,300);gr.addColorStop(0,'#1f3a5f');gr.addColorStop(1,'#121212');rc(0,0,400,300,gr);dot(24,26,13,'#000');dot(60,26,13,'#000');T('‹',24,32,16,'#fff',700,0,'center');T('›',60,32,16,'#fff',700,0,'center');rr(300,12,84,28,14,'#fff');T('Premium',342,30,10,'#000',700,0,'center');
 T('Xayrli kun',16,78,24,'#fff',700);
 ['Yoqtirgan qoʻshiqlar','Daily Mix 1','Toshkent Beats','Chill Vibes','Top 50 — Oʻzbekiston','Yangi relizlar'].forEach((t,k)=>{const x=14+(k%2)*190,y=96+Math.floor(k/2)*52;rr(x,y,182,44,5,'#ffffff1a');if(k==0){const lg=g.createLinearGradient(x,y,x+44,y+44);lg.addColorStop(0,'#450af5');lg.addColorStop(1,'#c4efd9');rr(x,y,44,44,5,lg);T('♥',x+22,y+29,18,'#fff',400,0,'center')}else pic(x,y,44,44,k*5);T(t,x+52,y+26,11,'#fff',700)});
 const shelf=(y,title,items)=>{T(title,16,y,17,'#fff',700);items.forEach((it,k)=>{const x=16+k*126;pic(x,y+14,114,114,it[2]);T(it[0],x,y+146,11,'#fff',700);W(it[1],x,y+160,114,9.5,'#a7a7a7',12,2)})};
 shelf(290,'Siz uchun',[['Daily Mix 2','Shahzoda, Ulugʻbek va boshqalar',31],['Release Radar','Yangi qoʻshiqlar sizga',17],['Discover Weekly','Haftalik yangi kashfiyotlar',44]]);
 shelf(490,'Yaqinda tinglangan',[['Tun Yoʻllari','Albom • Sevinch Mo‘minova',9],['Sokin Kun','Playlist • Spotify',23],['Yoz Kayfiyati','Playlist • 1,2 mln saqlangan',5]]);
 T('Mashhur qoʻshiqlar',16,720,17,'#fff',700);[['Kechasi','Sevinch','3:42','1 204 331'],['Oʻylama','Ulugʻbek','2:58','874 120'],['Yulduzlar','Shahzoda','4:10','2 410 887'],['Yoʻl','Ozodbek','3:21','410 392'],['Tong','Munisa Rizayeva','3:05','1 009 311'],['Bahor','Jahongir','3:49','298 773']].forEach((s,k)=>{const y=740+k*56;T(''+(k+1),22,y+30,12,k==0?'#1db954':'#a7a7a7',400,0,'center');pic(40,y+6,40,40,k*9+2);T(s[0],90,y+22,12,k==0?'#1db954':'#fff',600);T(s[1],90,y+38,10,'#a7a7a7');T(s[3],270,y+30,10,'#a7a7a7',400,0,'right');T(s[2],380,y+30,10,'#a7a7a7',400,0,'right')});
 rr(16,1090,368,44,8,'#181818');pic(24,1096,32,32,12);T('Kechasi',64,1110,11,'#fff',700);T('Sevinch',64,1124,9.5,'#a7a7a7');dot(260,1112,14,'#fff');T('▶',261,1117,11,'#000',400,0,'center');T('⏮',220,1117,12,'#fff',400,0,'center');T('⏭',300,1117,12,'#fff',400,0,'center');rr(130,1128,240,3,2,'#4d4d4d');rr(130,1128,60+(TK*6)%170,3,2,'#1db954')},
x(){rc(52,0,1,1200,'#2f3336');rc(296,0,1,1200,'#2f3336');T('𝕏',26,36,22,'#e7e9ea',700,0,'center');[['⌂','Bosh sahifa'],['⌕','Kashf'],['🔔','Bildirish'],['✉','Xabarlar'],['☺','Profil'],['⋯','Yana']].forEach((q,k)=>T(q[0],26,82+k*48,18,'#e7e9ea',400,0,'center'));rr(8,372,36,36,18,'#1d9bf0');T('+',26,397,20,'#fff',700,0,'center');
 rc(53,0,243,48,'#000');T('Siz uchun',110,30,12,'#e7e9ea',700,0,'center');T('Kuzatayotgan',230,30,12,'#71767b',500,0,'center');rc(84,44,52,4,'#1d9bf0');rc(53,48,243,1,'#2f3336');if(TK%6>2){rr(110,54,110,20,10,'#1d9bf0');T('Yangi postlar ↑',165,68,9,'#fff',700,0,'center')}
 av(72,76,13,7);T('Nimalar boʻlyapti?',94,82,13,'#71767b');rr(236,94,50,22,11,'#1d9bf0');T('Post',261,109,10.5,'#fff',700,0,'center');rc(53,126,243,1,'#2f3336');
 [['Kun.uz','@kunuz','2 s','Toshkentda yangi texnopark ochildi. Loyiha 2 000 dan ortiq ish oʻrni yaratadi.',0,'48','210','1,4 ming','92 ming'],['Dasturchi Aziz','@aziz_dev','4 s','Bugun 100 kunlik kod yozish challengeni yakunladim. Har kuni kamida 1 ta commit! 💪 #100DaysOfCode',0,'12','64','890','24 ming'],['Space Daily','@spacedaily','6 s','Yangi teleskop olingan birinchi suratlar nashr etildi. Uzoq galaktikalar ilgari hech qachon bunchalik aniq koʻrinmagan.',1,'320','1,8 ming','9,4 ming','410 ming'],['Til Akademiya','@tilakademiya','9 s','Ingliz tilini tez oʻrganishning 5 ta oddiy qoidasi 🧵👇',0,'27','143','602','31 ming'],['Futbol UZ','@futboluz','12 s','Terma jamoa yangi mavsumga tayyorgarlikni boshladi. Mashgʻulotlar Toshkentda oʻtkaziladi.',1,'96','410','2,2 ming','120 ming']].reduce((y,p,k)=>{av(72,y+18,14,k*3+8);T(p[0],94,y+14,11.5,'#e7e9ea',700);T('✔',94+M(p[0],11.5,700)+4,y+14,9,'#1d9bf0',700);T(p[1]+' · '+p[2],94,y+28,9.5,'#71767b');let e=W(p[3],94,y+46,194,11.5,'#e7e9ea',15,5);if(p[4]){pic(94,e+4,194,110,k*5+3);e+=118}
  const ay=e+14;[['💬',p[5]],['🔁',p[6]],['♡',p[7]],['📊',p[8]]].forEach((a,j)=>T(a[0]+' '+a[1],94+j*50,ay,9,'#71767b'));rc(53,ay+10,243,1,'#2f3336');return ay+10},138);
 rr(304,10,86,28,14,'#202327');mag(318,24,14,'#71767b');T('Qidirish',328,28,9.5,'#71767b');rr(304,50,86,330,12,'#16181c');T('Trendda',312,70,12,'#e7e9ea',800);
 [['#Toshkent','12,4 ming post'],['Texnologiya','38,1 ming post'],['#Navroʻz','9 ming post'],['Futbol','54 ming post'],['#Dasturlash','7,2 ming post'],['Yangi yil','21 ming post'],['#UzbekistanBook','4,8 ming post']].forEach((t,k)=>{T('Trendda · '+(k+1),312,92+k*38,7.5,'#71767b');T(t[0],312,104+k*38,10,'#e7e9ea',700);T(t[1],312,115+k*38,7.5,'#71767b')})}
};
const wrapHero=(k,h,fn)=>{const o=LAY[k];LAY[k]=function(){fn();g.save();g.translate(0,h);o();g.restore()}};
wrapHero('google',330,()=>{T('Gmail   Rasmlar',270,34,12,'#202124');av(372,30,13,3);let x=200-M('Google',72,700)/2;[...'Google'].forEach((c,k)=>{T(c,x,150,72,['#4285f4','#ea4335','#fbbc05','#4285f4','#34a853','#ea4335'][k],700);x+=M(c,72,700)});
 rr(40,184,320,46,23,'#fff');rst(40,184,320,46,23,'#dfe1e5',1.4);mag(62,207,18,'#9aa0a6');T('🎙',336,214,16,'#4285f4',400,0,'center');
 rr(88,250,112,32,4,'#f8f9fa');rst(88,250,112,32,4,'#f8f9fa',1);T('Google qidiruvi',144,271,11,'#3c4043',400,0,'center');rr(206,250,118,32,4,'#f8f9fa');T('Omadimni sinash',265,271,11,'#3c4043',400,0,'center');
 ['Haqida','Reklama','Biznes','Qidiruv qanday ishlaydi'].forEach((t,k)=>T(t,[24,76,128,184][k],314,10,'#5f6368'))});
wrapHero('tg',300,()=>{rc(0,0,400,300,'#fff');rc(0,0,400,52,'#3390ec');dot(26,26,13,'#fff');T('Telegram',48,33,20,'#fff',700);
 dot(200,140,58,'#2aabee');g.fillStyle='#fff';g.beginPath();g.moveTo(166,138);g.lineTo(238,108);g.lineTo(222,176);g.lineTo(198,158);g.lineTo(186,172);g.lineTo(186,152);g.closePath();g.fill();g.fillStyle='#c8daea';g.beginPath();g.moveTo(186,152);g.lineTo(226,124);g.lineTo(198,158);g.closePath();g.fill();
 T('Telegram',200,240,28,'#000',700,0,'center');T('Xabarlashuvning yangi davri',200,264,13,'#707579',400,0,'center')});
wrapHero('wiki',250,()=>{rc(0,0,400,250,'#fff');dot(60,70,34,'#e8e8e8');ring(60,70,34,'#777',1.5);ring(60,70,16,'#999',1);ln(26,70,94,70,'#999',1);ln(60,36,60,104,'#999',1);T('W',60,82,30,'#444',400,'Georgia,serif','center');
 T('VIKIPEDIYA',230,56,26,'#000',400,'Georgia,serif','center');T('Erkin ensiklopediya',230,74,11,'#54595d',400,0,'center');rr(36,126,260,34,4,'#fff');rst(36,126,260,34,4,'#a2a9b1');T('Vikipediyadan qidirish',50,148,12,'#72777d');rr(296,126,70,34,4,'#36c');T('Qidirish',331,148,11,'#fff',700,0,'center');
 T('Vikipediyaga xush kelibsiz,',36,200,22,'#000',400,'Georgia,serif');T('erkin ensiklopediya, uni har kim tahrirlashi mumkin',36,222,11,'#0645ad');T('Oʻzbek tilida 160 000 dan ortiq maqola',36,238,10,'#54595d')});
wrapHero('sp',300,()=>{const bg=g.createLinearGradient(0,0,0,300);bg.addColorStop(0,'#2b2060');bg.addColorStop(1,'#121212');rc(0,0,400,300,bg);dot(30,28,13,'#1db954');T('Spotify',52,35,20,'#fff',700);
 const bn=g.createLinearGradient(14,60,386,200);bn.addColorStop(0,'#7b5fd0');bn.addColorStop(1,'#33245f');rr(14,60,372,142,12,bn);T('Xayrli tong',30,118,30,'#fff',700);T('Siz uchun tayyorlandi',30,140,12,'#e0d8ff');av(320,130,46,6);dot(352,184,18,'#1db954');tri(346,175,16,'#000');
 ['Daily Mix 1','Daily Mix 2','Daily Mix 3'].forEach((t,k)=>{const x=14+k*126;rr(x,212,118,76,8,'#ffffff14');pic(x+6,218,64,64,k*7+3);T(t,x+76,252,9.5,'#fff',700)})});
wrapHero('gh',250,()=>{rc(0,0,400,250,'#0d1117');rc(0,0,400,46,'#161b22');dot(24,23,12,'#e6edf3');T('GitHub',44,29,15,'#fff',700);['Mahsulot','Yechimlar','Resurslar','Narxlar'].forEach((t,k)=>T(t,[118,176,238,300][k],28,9.5,'#e6edf3'));
 rr(14,60,372,30,6,'#161b22');rst(14,60,372,30,6,'#30363d');T('Qidirish yoki oʻtish...',50,79,11,'#7d8590');mag(30,75,16,'#7d8590');
 T('Repozitoriylar',32,126,16,'#fff',700);T('github / github',32,156,15,'#58a6ff',700);rr(130,142,38,16,8,'#0000');rst(130,142,38,16,8,'#30363d');T('Public',149,154,8.5,'#7d8590',400,0,'center');T('Insonlar dasturni qanday yaratadi',32,176,11.5,'#e6edf3');T('★ 172k    ⑂ 35.1k',32,200,11,'#7d8590');
 dot(320,150,40,'#e6edf3');g.fillStyle='#e6edf3';g.beginPath();g.moveTo(286,128);g.lineTo(292,104);g.lineTo(308,118);g.fill();g.beginPath();g.moveTo(354,128);g.lineTo(348,104);g.lineTo(332,118);g.fill();dot(307,150,5,'#0d1117');dot(333,150,5,'#0d1117')});
wrapHero('rd',270,()=>{rc(0,0,400,270,'#fff');dot(24,23,13,'#ff4500');T('reddit',44,31,20,'#ff4500',700);rr(130,10,170,28,14,'#f6f7f8');mag(148,24,14,'#878a8c');T('Qidirish',160,29,11,'#878a8c');rc(0,46,400,1,'#edeff1');
 [['⌂','Bosh sahifa'],['↗','Ommabop'],['⌕','Kashf'],['▤','Hammasi']].forEach((q,k)=>{if(!k)rr(8,58,98,28,6,'#eaedef');T(q[0],18,77+k*30,13,'#1c1c1c');T(q[1],38,77+k*30,11,'#1c1c1c',k?400:700)});T('MOSLASHTIRILGAN LENTALAR',12,190,8,'#878a8c',700);T('+ Lenta yaratish',14,210,10.5,'#1c1c1c');
 rc(112,52,1,208,'#edeff1');dot(130,66,8,'#0079d3');T('r/technology • 8 soat oldin',144,70,9.5,'#576f76');T('Sunʼiy intellektning yangi davri keldi',124,100,16,'#1c1c1c',700);pic(124,112,262,80,15);T('▲ 12,4k ▼   💬 743   ↗ Ulashish',124,214,10,'#576f76',700)});
wrapHero('li',250,()=>{rc(0,0,400,250,'#f3f2ef');rc(0,0,400,56,'#fff');T('Linked',14,36,22,'#0a66c2',700);rr(80,12,30,30,4,'#0a66c2');T('in',95,34,18,'#fff',700,0,'center');
 [['⌂','Bosh'],['👥','Tarmoq'],['💼','Ishlar'],['✉','Xabarlar'],['🔔','Bildirish']].forEach((q,k)=>{T(q[0],146+k*50,30,13,'#666',400,0,'center');T(q[1],146+k*50,46,8,'#666',400,0,'center')});rc(124,52,52,3,'#191919');
 rr(8,66,384,176,8,'#fff');av(34,96,20,9);T('Jasur Karimov',62,92,13,'#000',700);T('Dasturiy taʼminot muhandisi',62,106,10,'#666');T('2 soat oldin • 🌐',62,119,9,'#666');T('Yaxshiroq ertangi kunni birgalikda quramiz. 💙',20,146,12.5,'#000');pic(8,156,384,86,1)});

  function drawPage(i) {
    if (!S[i]) return;
    [BG, FG, AC] = S[i].slice(3);
    const atlasIdx = i < 25 ? i : i - 25;
    g = i < 25 ? g0 : g1;
    const x0 = (atlasIdx % GX) * CW, y0 = Math.floor(atlasIdx / GX) * CH;
    g.save();
    g.beginPath();
    g.rect(x0, y0, CW, CH);
    g.clip();
    g.translate(x0, y0);
    g.scale(K, CH / 1200);
    g.filter = INV[i] ? 'invert(1) hue-rotate(180deg)' : 'none';
    rc(0, 0, 400, 1200, BG);
    if (IMG[i]) {
      g.imageSmoothingEnabled = true;
      g.imageSmoothingQuality = 'high';
      const im = IMG[i], h = Math.max(60, 400 * im.height / im.width);
      for (let y = 0; y < 1200; y += h) g.drawImage(im, 0, y, 400, h);
    } else if (LAY[S[i][2]]) {
      LAY[S[i][2]]();
    } else {
      drawExtraSite(i);
    }
    g.restore();
  }
  for (let i = 0; i < S.length; i++) drawPage(i);
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const tex0 = new THREE.CanvasTexture(ac0), tex1 = new THREE.CanvasTexture(ac1);
  tex0.anisotropy = tex1.anisotropy = maxAniso;

  /* ---- shaders: one draw call for all 180 screens using dual 5x5 HD atlases ---- */
  const FR = `
uniform sampler2D uTex0,uTex1,uBar;uniform float uT,uDim;
varying vec2 vUv;varying float vPage,vSpd,vPh,vHi,vD,vWY;
void main(){
  float local=vPage<25.?vPage:vPage-25.;
  float col=mod(local,5.),row=floor(local/5.);
  float y=fract(uT*vSpd+vPh+(1.-vUv.y)*.208);
  vec2 uv=vec2((col+clamp(vUv.x,.004,.996))/5.,1.-(row+clamp(y,.002,.998))/5.);
  vec3 c=vPage<25.?texture2D(uTex0,uv).rgb:texture2D(uTex1,uv).rgb;
  vec2 e=min(vUv,1.-vUv);float edge=min(e.x*1.7,e.y);
  float bcol=mod(vPage,10.),brow=floor(vPage/10.);
  float bar=step(.9,vUv.y);vec2 bu=vec2((bcol+clamp(vUv.x,.003,.997))/10.,1.-(brow+clamp((1.-vUv.y)/.1,.02,.98))/5.);c=mix(c,texture2D(uBar,bu).rgb,bar);
  c*=smoothstep(0.,.012,edge);
  c*=.82+.18*vHi;
  c+=vHi*vec3(.24,.17,.42)*(1.-smoothstep(0.,.035,edge));
  c=mix(c,c*vec3(1.02,.85,1.32)+vec3(.06,.01,.13),smoothstep(10.,0.,vWY));
  c=mix(c,vec3(.024,.020,.059),smoothstep(10.,40.,vD));
  c*=1.-uDim;
  gl_FragColor=vec4(c,1.);
}`;
  const VI = `
attribute float aPage,aSpd,aPh,aHi;
varying vec2 vUv;varying float vPage,vSpd,vPh,vHi,vD,vWY;
void main(){
  vUv=uv;vPage=aPage;vSpd=aSpd;vPh=aPh;vHi=aHi;
  vec4 wp=modelMatrix*instanceMatrix*vec4(position,1.);
  vD=distance(wp.xyz,cameraPosition);vWY=wp.y;
  gl_Position=projectionMatrix*viewMatrix*wp;
}`;
  const VF = `
uniform float uPage,uSpdF,uPhF;
varying vec2 vUv;varying float vPage,vSpd,vPh,vHi,vD,vWY;
void main(){
  vUv=uv;vPage=uPage;vSpd=uSpdF;vPh=uPhF;vHi=0.;vD=0.;vWY=99.;
  gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);
}`;

  const URLS = META ? META.map(m => m[2]) : [
    'google.com', 'youtube.com', 'instagram.com', 'uz.wikipedia.org', 'amazon.com', 'netflix.com',
    'reddit.com', 'web.telegram.org', 'github.com', 'linkedin.com', 'open.spotify.com', 'x.com'
  ];
  const bc = document.createElement('canvas');
  bc.width = 4000;
  bc.height = 150;
  const bg2 = bc.getContext('2d');
  URLS.forEach((u, i) => {
    const x0 = (i % 10) * 400, y0 = Math.floor(i / 10) * 30;
    bg2.fillStyle = '#202124';
    bg2.fillRect(x0, y0, 400, 30);
    [['#ff5f57', 12], ['#febc2e', 26], ['#28c840', 40]].forEach(d => {
      bg2.fillStyle = d[0];
      bg2.beginPath();
      bg2.arc(x0 + d[1], y0 + 15, 4.2, 0, 7);
      bg2.fill();
    });
    bg2.fillStyle = '#35363a';
    bg2.beginPath();
    bg2.moveTo(x0 + 68, y0 + 15);
    bg2.arc(x0 + 82, y0 + 15, 10.5, Math.PI / 2, Math.PI * 1.5);
    bg2.lineTo(x0 + 372, y0 + 4.5);
    bg2.arc(x0 + 372, y0 + 15, 10.5, -Math.PI / 2, Math.PI / 2);
    bg2.closePath();
    bg2.fill();
    bg2.font = '12.5px Arial,sans-serif';
    bg2.fillStyle = '#9aa0a6';
    bg2.fillText('\u{1F512}', x0 + 78, y0 + 19.5);
    bg2.fillStyle = '#e8eaed';
    bg2.fillText(u, x0 + 98, y0 + 19.5);
  });
  const barTex = new THREE.CanvasTexture(bc);
  const U = { uTex0: { value: tex0 }, uTex1: { value: tex1 }, uBar: { value: barTex }, uT: { value: 0 }, uDim: { value: 0 } };

  /* ---- the well ---- */
  const geo = new THREE.PlaneGeometry(SW, SH);
  const aPage = new Float32Array(N), aSpd = new Float32Array(N), aPh = new Float32Array(N), hi = new Float32Array(N);
  const POS = [], THT = [], MAT = [], o = new THREE.Object3D();
  const perm = Array.from({ length: S.length }, (_, idx) => idx);
  for (let i = perm.length - 1; i > 0; i--) {
    const j = Math.floor(rngf(i + 19)() * (i + 1));
    [perm[i], perm[j]] = [perm[j], perm[i]];
  }
  let n = 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const th = (c + (r % 2 ? 0.5 : 0)) * Math.PI * 2 / COLS;
      o.position.set(R * Math.sin(th), r * PITCH + SH / 2 + 0.15, R * Math.cos(th));
      o.rotation.set(0, th + Math.PI, 0);
      o.updateMatrix();
      POS.push(o.position.clone());
      THT.push(th);
      MAT.push(o.matrix.clone());
      aPage[n] = perm[(n * 7) % S.length];
      aSpd[n] = 0.6 + Math.random() * 0.9;
      aPh[n] = Math.random();
      n++;
    }
  }
  geo.setAttribute('aPage', new THREE.InstancedBufferAttribute(aPage, 1));
  geo.setAttribute('aSpd', new THREE.InstancedBufferAttribute(aSpd, 1));
  geo.setAttribute('aPh', new THREE.InstancedBufferAttribute(aPh, 1));
  const hiAttr = new THREE.InstancedBufferAttribute(hi, 1);
  hiAttr.setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('aHi', hiAttr);
  const mesh = new THREE.InstancedMesh(geo, new THREE.ShaderMaterial({ uniforms: U, vertexShader: VI, fragmentShader: FR, side: THREE.DoubleSide }), N);
  MAT.forEach((m, i) => mesh.setMatrixAt(i, m));
  mesh.frustumCulled = false;
  scene.add(mesh);

  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(R + 0.15, R + 0.15, H + 6, 48, 1, true),
    new THREE.MeshBasicMaterial({ color: 0x08080a, side: THREE.BackSide })
  );
  shaft.position.y = H / 2;
  scene.add(shaft);

  function radial(stops) {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const x = c.getContext('2d'), gr = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    stops.forEach(s => gr.addColorStop(s[0], s[1]));
    x.fillStyle = gr;
    x.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  }
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(R + 0.15, 64),
    new THREE.MeshBasicMaterial({ map: radial([[0, 'rgba(210,130,255,1)'], [0.35, 'rgba(110,70,255,0.5)'], [1, 'rgba(8,8,14,1)']]) })
  );
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  const plat = new THREE.Mesh(new THREE.CircleGeometry(2.9, 64), new THREE.MeshBasicMaterial({ color: 0x07070a }));
  plat.rotation.x = -Math.PI / 2;
  plat.position.y = 0.012;
  scene.add(plat);

  [[1.35, 1.5, 1, 0xff5fd8], [2.15, 2.24, 0.85, 0x8b5cff], [2.8, 2.9, 0.65, 0x3ab0ff], [3.4, 3.46, 0.4, 0xff5fd8]].forEach(q => {
    const rg = new THREE.Mesh(
      new THREE.RingGeometry(q[0], q[1], 96),
      new THREE.MeshBasicMaterial({ color: q[3], transparent: true, opacity: q[2], side: THREE.DoubleSide, depthWrite: false })
    );
    rg.rotation.x = -Math.PI / 2;
    rg.position.y = 0.03;
    scene.add(rg);
  });

  const glow = new THREE.Mesh(
    new THREE.PlaneGeometry(7, 7),
    new THREE.MeshBasicMaterial({
      map: radial([[0, 'rgba(215,160,255,0.9)'], [0.4, 'rgba(130,80,255,0.28)'], [1, 'rgba(110,60,255,0)']]),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  );
  glow.position.set(0, 1.6, 0.3);
  scene.add(glow);

  /* lifelike sculpted observer, back to us, Fresnel rim-lit */
  const fig = new THREE.Group();
  const figMat = new THREE.ShaderMaterial({
    uniforms: {
      uRim: { value: new THREE.Color(0xc99bff) },
      uRim2: { value: new THREE.Color(0x7c5cff) },
      uFloor: { value: new THREE.Color(0xd282ff) }
    },
    vertexShader: `
      varying vec3 vN, vV;
      varying float vY;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vN = normalize(mat3(modelMatrix) * normal);
        vV = normalize(cameraPosition - wp.xyz);
        vY = wp.y;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uRim, uRim2, uFloor;
      varying vec3 vN, vV;
      varying float vY;
      void main() {
        vec3 n = normalize(vN);
        vec3 v = normalize(vV);
        float ndv = clamp(dot(n, v), 0.0, 1.0);
        float fres = pow(1.0 - ndv, 2.75);
        float keyL = clamp(dot(n, normalize(vec3(0.55, 0.72, -0.45))) * 0.5 + 0.5, 0.0, 1.0);
        float fillL = clamp(dot(n, normalize(vec3(-0.75, 0.35, -0.35))) * 0.5 + 0.5, 0.0, 1.0);
        float floorUp = clamp(-n.y * 0.5 + 0.5, 0.0, 1.0) * smoothstep(1.55, 0.0, vY);
        vec3 base = vec3(0.022, 0.024, 0.038);
        vec3 col = base
          + uRim * (fres * (0.42 + 0.68 * keyL))
          + uRim2 * (fres * 0.55 * fillL + ndv * 0.03)
          + uFloor * (floorUp * 0.22 + fres * floorUp * 0.35);
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });

  function makeLathe(pts, segs = 28) {
    const v2 = pts.map(([r, y]) => new THREE.Vector2(r, y));
    const g = new THREE.LatheGeometry(v2, segs);
    g.computeVertexNormals();
    return g;
  }

  function makeLimb(pts, radii, segs = 24, radSegs = 14) {
    const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], p[1], p[2])));
    const frames = curve.computeFrenetFrames(segs, false);
    const pos = [], idx = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const P = curve.getPointAt(t);
      const N = frames.normals[i], B = frames.binormals[i];
      const rf = t < 0.5
        ? radii[0] + (radii[1] - radii[0]) * (t * 2)
        : radii[1] + (radii[2] - radii[1]) * ((t - 0.5) * 2);
      const r = i === 0 || i === segs ? rf * 0.65 : rf;
      for (let j = 0; j <= radSegs; j++) {
        const th = (j / radSegs) * Math.PI * 2;
        const cs = Math.cos(th), sn = Math.sin(th);
        pos.push(
          P.x + r * (cs * N.x + sn * B.x),
          P.y + r * (cs * N.y + sn * B.y),
          P.z + r * (cs * N.z + sn * B.z)
        );
      }
    }
    const stride = radSegs + 1;
    for (let i = 0; i < segs; i++) {
      for (let j = 0; j < radSegs; j++) {
        const a = i * stride + j, b = (i + 1) * stride + j;
        idx.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  function addM(gm, parent, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Mesh(gm, figMat);
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    m.rotation.set(rx, ry, rz);
    parent.add(m);
    return m;
  }

  /* Lower body: natural contrapposto stance (knees bend forward -Z) */
  const leftLeg = makeLimb(
    [[-0.095, 0.92, 0.0], [-0.098, 0.5, -0.018], [-0.098, 0.25, 0.012], [-0.098, 0.04, 0.0]],
    [0.098, 0.068, 0.046], 24, 16
  );
  const rightLeg = makeLimb(
    [[0.095, 0.92, 0.0], [0.11, 0.5, -0.045], [0.115, 0.25, 0.01], [0.116, 0.04, 0.03]],
    [0.096, 0.066, 0.045], 24, 16
  );
  addM(leftLeg, fig);
  addM(rightLeg, fig);

  const shoeGeo = new THREE.SphereGeometry(1, 16, 12);
  addM(shoeGeo, fig, -0.098, 0.036, -0.045, 0.054, 0.038, 0.125, 0.04, -0.06, 0);
  addM(shoeGeo, fig, 0.116, 0.036, -0.01, 0.054, 0.038, 0.125, 0.06, 0.14, 0);

  /* Upper body group (subtle breathing & lean) */
  const upperGroup = new THREE.Group();
  fig.add(upperGroup);

  const torsoGeo = makeLathe([
    [0.01, 0.72],
    [0.215, 0.75],
    [0.205, 0.88],
    [0.178, 1.06],
    [0.205, 1.26],
    [0.238, 1.46],
    [0.22, 1.56],
    [0.11, 1.615],
    [0.062, 1.645],
    [0.054, 1.71],
    [0.01, 1.72]
  ], 32);
  const torsoMesh = addM(torsoGeo, upperGroup, 0, 0, 0, 1, 1, 0.62);

  /* Tailored jacket collar */
  const collarGeo = makeLathe([
    [0.068, 1.61],
    [0.096, 1.64],
    [0.09, 1.69],
    [0.066, 1.675]
  ], 24);
  addM(collarGeo, upperGroup, 0, 0, 0.005, 1, 1, 0.88);

  /* Natural curved arms (left relaxed, right slightly bent near coat) */
  const leftArmGroup = new THREE.Group();
  leftArmGroup.position.set(-0.225, 1.53, 0);
  upperGroup.add(leftArmGroup);
  addM(makeLimb(
    [[0, 0, 0], [-0.045, -0.18, 0.015], [-0.062, -0.36, -0.028], [-0.048, -0.54, -0.065]],
    [0.068, 0.048, 0.032], 22, 14
  ), leftArmGroup);
  addM(shoeGeo, leftArmGroup, -0.046, -0.565, -0.072, 0.03, 0.048, 0.036, 0.18, 0, -0.1);

  const rightArmGroup = new THREE.Group();
  rightArmGroup.position.set(0.225, 1.53, 0);
  upperGroup.add(rightArmGroup);
  addM(makeLimb(
    [[0, 0, 0], [0.052, -0.17, 0.025], [0.072, -0.34, -0.045], [0.038, -0.47, -0.125]],
    [0.068, 0.048, 0.032], 22, 14
  ), rightArmGroup);
  addM(shoeGeo, rightArmGroup, 0.032, -0.49, -0.135, 0.03, 0.046, 0.035, 0.35, 0, 0.14);

  /* Head & hair group (looks slowly at screens) */
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.69, 0.006);
  upperGroup.add(headGroup);

  const craniumGeo = new THREE.SphereGeometry(1, 24, 18);
  addM(craniumGeo, headGroup, 0, 0.12, -0.01, 0.092, 0.115, 0.104, -0.06, 0, 0);
  addM(craniumGeo, headGroup, 0, 0.145, 0.016, 0.097, 0.102, 0.105, 0.12, 0, 0);
  addM(craniumGeo, headGroup, 0, 0.052, -0.012, 0.062, 0.055, 0.078);

  fig.scale.setScalar(0.95);
  fig.position.set(0, 0, 1.2);
  scene.add(fig);

  /* ---- camera ---- */
  const TOP = H - 2.5, END_Y = 1.7, END_Z = 4.6;
  function setCam(p) {
    const e = ease(p), yaw = p * Math.PI * 4, rho = 1.2 + (END_Z - 1.2) * ease(cl(p * 1.1));
    camera.position.set(rho * Math.sin(yaw), TOP + (END_Y - TOP) * e, rho * Math.cos(yaw));
    camera.rotation.set(-(1 - ease(cl(p / 0.85))) * 1.0, yaw, Math.sin(p * Math.PI * 3) * (1 - p) * 0.6);
  }

  /* ---- pulling a screen off the wall and flipping (1280px native HD texture) ---- */
  const focusCanvas = document.createElement('canvas');
  focusCanvas.width = 1280;
  focusCanvas.height = 1800;
  const fgCtx = focusCanvas.getContext('2d');
  const focusTex = new THREE.CanvasTexture(focusCanvas);
  focusTex.anisotropy = maxAniso;
  focusTex.minFilter = THREE.LinearMipmapLinearFilter;
  focusTex.magFilter = THREE.LinearFilter;

  const focusBarCanvas = document.createElement('canvas');
  focusBarCanvas.width = 1280;
  focusBarCanvas.height = 72;
  const fbCtx = focusBarCanvas.getContext('2d');
  const focusBarTex = new THREE.CanvasTexture(focusBarCanvas);
  focusBarTex.anisotropy = maxAniso;

  let focusHeightRatio = 0.402;
  function updateFocusTex(idx) {
    const im = IMG[idx];
    if (im && im.width > 0) {
      const h = Math.max(200, Math.round(1280 * im.height / im.width));
      fgCtx.imageSmoothingEnabled = true;
      fgCtx.imageSmoothingQuality = 'high';
      fgCtx.fillStyle = '#101827';
      fgCtx.fillRect(0, 0, 1280, 1800);
      for (let y = 0; y < 1800; y += h) {
        fgCtx.drawImage(im, 0, y, 1280, h);
      }
      focusHeightRatio = 725 / 1800;
    } else {
      const savedG = g;
      g = fgCtx;
      g.save();
      g.scale(3.2, 1.5);
      rc(0, 0, 400, 1200, (S[idx] && S[idx][3]) || '#101827');
      if (S[idx] && LAY[S[idx][2]]) LAY[S[idx][2]]();
      else if (S[idx]) drawExtraSite(idx);
      g.restore();
      g = savedG;
      focusHeightRatio = 725 / 1800;
    }
    focusTex.needsUpdate = true;

    const urlStr = URLS[idx] || 'pixelcraft.uz';
    fbCtx.fillStyle = '#202124';
    fbCtx.fillRect(0, 0, 1280, 72);
    [['#ff5f57', 34], ['#febc2e', 66], ['#28c840', 98]].forEach(d => {
      fbCtx.fillStyle = d[0];
      fbCtx.beginPath();
      fbCtx.arc(d[1], 36, 9, 0, 7);
      fbCtx.fill();
    });
    fbCtx.fillStyle = '#35363a';
    fbCtx.beginPath();
    fbCtx.moveTo(170, 36);
    fbCtx.arc(194, 36, 22, Math.PI / 2, Math.PI * 1.5);
    fbCtx.lineTo(1210, 14);
    fbCtx.arc(1210, 36, 22, -Math.PI / 2, Math.PI / 2);
    fbCtx.closePath();
    fbCtx.fill();
    fbCtx.font = '25px Inter,Arial,sans-serif';
    fbCtx.fillStyle = '#9aa0a6';
    fbCtx.fillText('\u{1F512}', 188, 45);
    fbCtx.fillStyle = '#e8eaed';
    fbCtx.fillText(urlStr, 232, 45);
    focusBarTex.needsUpdate = true;
    fmat.uniforms.uRatio.value = focusHeightRatio;
  }

  const FR_FOCUS = `
uniform sampler2D uFocusTex,uFocusBar;uniform float uT,uPhF,uRatio;
varying vec2 vUv;
void main(){
  float pageY=clamp((0.9-vUv.y)/0.9,0.,1.);
  float wave=1.-abs(fract(uT*1.25+uPhF)*2.-1.);
  float scrollOff=wave*max(0.01,1.-uRatio);
  float y=clamp(scrollOff+pageY*uRatio,.002,.998);
  vec3 c=texture2D(uFocusTex,vec2(clamp(vUv.x,.002,.998),1.-y)).rgb;
  float bar=step(.9,vUv.y);
  vec3 bcCol=texture2D(uFocusBar,vec2(clamp(vUv.x,.002,.998),clamp((vUv.y-.9)/.1,.02,.98))).rgb;
  c=mix(c,bcCol,bar);
  vec2 e=min(vUv,1.-vUv);float edge=min(e.x*1.7,e.y);
  c*=smoothstep(0.,.008,edge);
  gl_FragColor=vec4(c,1.);
}`;

  const fmat = new THREE.ShaderMaterial({
    uniforms: { uFocusTex: { value: focusTex }, uFocusBar: { value: focusBarTex }, uT: U.uT, uPage: { value: 0 }, uSpdF: { value: 1 }, uPhF: { value: 0 }, uRatio: { value: 0.402 } },
    vertexShader: VF,
    fragmentShader: FR_FOCUS,
    side: THREE.DoubleSide,
    depthTest: false,
    transparent: true
  });
  const fmesh = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), fmat);
  fmesh.visible = false;
  fmesh.frustumCulled = false;
  fmesh.renderOrder = 999;
  scene.add(fmesh);

  const zeroM = new THREE.Matrix4().makeScale(0, 0, 0);
  const FP = new THREE.Vector3(), FQ = new THREE.Quaternion(), tmpV = new THREE.Vector3();
  const ui = $('ui');
  let F = -1, ft = 0, fdir = 0, flip = null;

  function cap() {
    $('cn').textContent = S[pageIdx][0];
    $('cd').textContent = getDesc(pageIdx);
    $('ci').textContent = String(pageIdx + 1).padStart(2, '0') + ' / ' + S.length;
  }
  function openF(i) {
    F = i;
    pageIdx = aPage[i];
    FP.copy(POS[i]);
    FQ.setFromEuler(new THREE.Euler(0, THT[i] + Math.PI, 0));
    mesh.setMatrixAt(i, zeroM);
    mesh.instanceMatrix.needsUpdate = true;
    fmat.uniforms.uPage.value = pageIdx;
    fmat.uniforms.uPhF.value = aPh[i];
    updateFocusTex(pageIdx);
    fmesh.visible = true;
    fdir = 1;
    flip = null;
    cap();
    ui.classList.add('on');
  }
  function closeF() {
    if (F < 0) return;
    fdir = -1;
    ui.classList.remove('on');
  }
  function flipTo(d) {
    if (F < 0 || ft < 1 || flip || fdir < 0) return;
    flip = { t: 0, d, sw: 0 };
  }
  function focusUpdate(dt) {
    if (F < 0) return;
    ft = cl(ft + fdir * dt / 0.9);
    const e = ease(ft);
    camera.getWorldDirection(tmpV);
    const tp_ = camera.position.clone().addScaledVector(tmpV, 3.3);
    const vh = 2 * 3.3 * Math.tan(camera.fov * Math.PI / 360), vw = vh * camera.aspect;
    const s = Math.min(1.45, vw * 0.9 / SW, vh * 0.78 / SH);
    fmesh.position.copy(FP).lerp(tp_, e);
    fmesh.quaternion.copy(FQ).slerp(camera.quaternion, e);
    fmesh.scale.setScalar(1 + (s - 1) * e);
    let ang = 0;
    if (flip) {
      flip.t += dt / 0.7;
      const t = Math.min(flip.t, 1);
      if (t >= 0.5 && !flip.sw) {
        flip.sw = 1;
        pageIdx = (pageIdx + flip.d + S.length) % S.length;
        fmat.uniforms.uPage.value = pageIdx;
        updateFocusTex(pageIdx);
        cap();
      }
      ang = t < 0.5 ? flip.d * ease(t * 2) * Math.PI / 2 : -flip.d * (1 - ease((t - 0.5) * 2)) * Math.PI / 2;
      if (t >= 1) flip = null;
    }
    fmesh.rotateY(ang);
    U.uDim.value = 0.72 * e;
    if (fdir < 0 && ft <= 0) {
      mesh.setMatrixAt(F, MAT[F]);
      mesh.instanceMatrix.needsUpdate = true;
      fmesh.visible = false;
      F = -1;
      U.uDim.value = 0;
    }
  }

  $('pv').onclick = () => flipTo(-1);
  $('nx').onclick = () => flipTo(1);
  $('cx').onclick = closeF;
  $('ro').onclick = () => {
    const title = S[pageIdx][0], desc = getDesc(pageIdx);
    const msg = $('msg'), zakaz = $('zakaz');
    closeF();
    if (msg) msg.value = title + ' — ' + desc;
    if (zakaz) {
      zakaz.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => { if ($('name')) $('name').focus({ preventScroll: true }); }, 700);
    }
  };

  setInterval(() => {
    if (F >= 0 && ft >= 1 && !flip && !document.hidden && !IMG[pageIdx]) {
      TK++;
      drawPage(pageIdx);
      if (pageIdx < 25) tex0.needsUpdate = true;
      else tex1.needsUpdate = true;
    }
  }, 1100);

  addEventListener('keydown', e => {
    if (F < 0) return;
    if (e.key === 'ArrowRight') flipTo(1);
    else if (e.key === 'ArrowLeft') flipTo(-1);
    else if (e.key === 'Escape') closeF();
  });
  addEventListener('wheel', e => {
    if (F >= 0) {
      e.preventDefault();
      if (Math.abs(e.deltaY) > 10) flipTo(e.deltaY > 0 ? 1 : -1);
    }
  }, { passive: false });

  /* ---- swipe ---- */
  let tx0 = null;
  canvas.addEventListener('touchstart', e => { tx0 = e.touches[0].clientX; }, { passive: true });
  canvas.addEventListener('touchend', e => {
    if (tx0 == null || F < 0) return;
    const dx = e.changedTouches[0].clientX - tx0;
    tx0 = null;
    if (Math.abs(dx) > 50) flipTo(dx < 0 ? 1 : -1);
  }, { passive: true });

  /* ---- embedded real screenshots (HD, read-only) ---- */
  try { indexedDB.deleteDatabase('rotunda-shots'); } catch (e) {}
  const SHOTS = Array.isArray(window.ROTUNDA_SHOTS) ? window.ROTUNDA_SHOTS : [];
  let tmr0 = 0, tmr1 = 0;
  SHOTS.forEach((u, i) => {
    if (i >= S.length) return;
    const im = new Image();
    im.onload = () => {
      IMG[i] = im;
      drawPage(i);
      if (F >= 0 && pageIdx === i) updateFocusTex(i);
      if (i < 25) {
        clearTimeout(tmr0);
        tmr0 = setTimeout(() => { tex0.needsUpdate = true; }, 120);
      } else {
        clearTimeout(tmr1);
        tmr1 = setTimeout(() => { tex1.needsUpdate = true; }, 120);
      }
    };
    im.src = u;
  });

  /* ---- pointer ---- */
  const ndc = new THREE.Vector2(9, 9), ray = new THREE.Raycaster();
  let inside = false;
  const toNdc = (e, v) => {
    const b = canvas.getBoundingClientRect();
    v.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
  };
  canvas.addEventListener('pointermove', e => { toNdc(e, ndc); inside = true; });
  canvas.addEventListener('pointerleave', () => { inside = false; });
  canvas.addEventListener('click', e => {
    const v = new THREE.Vector2();
    toNdc(e, v);
    ray.setFromCamera(v, camera);
    if (F >= 0) {
      if (fdir > 0 && ft >= 1 && !ray.intersectObject(fmesh).length) closeF();
      return;
    }
    const h = ray.intersectObject(mesh);
    if (h.length && h[0].instanceId != null) openF(h[0].instanceId);
  });

  function hover() {
    let idx = -1;
    if (inside && F < 0) {
      ray.setFromCamera(ndc, camera);
      const h = ray.intersectObject(mesh);
      if (h.length) idx = h[0].instanceId;
    }
    canvas.style.cursor = idx >= 0 ? 'pointer' : 'default';
    let ch = false;
    for (let i = 0; i < N; i++) {
      const d = (i === idx ? 1 : 0) - hi[i];
      if (Math.abs(d) > 0.002) { hi[i] += d * 0.25; ch = true; }
    }
    if (ch) hiAttr.needsUpdate = true;
  }

  /* ---- render loop ---- */
  function rs() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  addEventListener('resize', rs);
  rs();

  const prog = () => cl(-J.getBoundingClientRect().top / Math.max(1, J.offsetHeight - innerHeight));
  const t1 = $('rt1'), t2 = $('rt2');
  let cp = prog(), prev = cp, vel = 0, last = performance.now(), active = true, raf = 0;

  function frame(now) {
    raf = 0;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    cp += (prog() - cp) * Math.min(1, dt * 6);
    vel += (Math.abs(cp - prev) / Math.max(dt, 0.001) - vel) * Math.min(1, dt * 5);
    prev = cp;
    U.uT.value += dt * (0.09 + vel * 6);
    setCam(cp);
    if (t1) {
      const o1 = 1 - cl(cp * 8);
      t1.style.opacity = o1;
      t1.classList.toggle('off', o1 <= 0.05);
    }
    if (t2) t2.style.opacity = F < 0 ? cl((cp - 0.9) * 10) : 0;
    hover();
    focusUpdate(dt);
    const tSec = now * 0.001;
    const breath = Math.sin(tSec * 1.45);
    upperGroup.position.y = breath * 0.005;
    upperGroup.rotation.y = Math.sin(tSec * 0.38) * 0.045;
    torsoMesh.scale.set(1 + breath * 0.008, 1, 0.62 + breath * 0.012);
    headGroup.rotation.y = Math.sin(tSec * 0.42) * 0.22 + Math.sin(tSec * 0.17) * 0.1;
    headGroup.rotation.x = 0.05 + Math.sin(tSec * 0.33) * 0.035;
    leftArmGroup.rotation.x = Math.sin(tSec * 0.85) * 0.025;
    rightArmGroup.rotation.x = -Math.sin(tSec * 0.78) * 0.02;
    fig.visible = !(F >= 0 && ft > 0.45);
    renderer.render(scene, camera);
    if (active || F >= 0) raf = requestAnimationFrame(frame);
  }

  const visObs = new IntersectionObserver(entries => {
    active = entries[0].isIntersecting;
    if (active && !raf) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }, { rootMargin: '250px 0px' });
  visObs.observe(J);

  window.updateRotundaLang = l => {
    curLang = l;
    applyHudLang();
    if (F >= 0) cap();
  };

  applyHudLang();
  raf = requestAnimationFrame(frame);
})();

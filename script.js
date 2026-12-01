const $=id=>document.getElementById(id);
(()=>{const t='Pixel Craft';document.querySelector('.pl').innerHTML=[...t].map((c,i)=>'<span class="c'+(i>5?' d':'')+'" style="--i:'+i+'">'+(c===' '?'&nbsp;':c)+'</span>').join('');let n=0;const iv=setInterval(()=>{n+=Math.random()*16+9;if(n>=100){n=100;clearInterval(iv);setTimeout(()=>{$('pre').classList.add('out');document.body.classList.remove('ld');setTimeout(()=>$('pre').remove(),1100)},200)}$('pf').style.width=n+'%';$('pn').textContent=Math.floor(n)},90)})();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');setTimeout(()=>e.target.style.transitionDelay='0ms',1300);io.unobserve(e.target);e.target.querySelectorAll('[data-n]').forEach(c=>{const n=+c.dataset.n;let i=0;const t=setInterval(()=>{i++;c.textContent=i+(i>=n?'+':'');if(i>=n)clearInterval(t)},1400/n)})}}),{threshold:.12});
document.querySelectorAll('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%4)*90+'ms';io.observe(el)});
const upd=()=>{const [n,p]=$('pkg').value.split('|');$('sum').textContent=p==='Kelishilgan'?'Kelishiladi':p+' soʻm'};
$('pkg').addEventListener('change',upd);
document.querySelectorAll('h2.rv').forEach(h=>{h.innerHTML=h.textContent.split(' ').map((w,i)=>'<span class="w"><span style="--i:'+i+'">'+w+'</span></span>').join(' ')});
if(matchMedia('(hover:hover) and (pointer:fine)').matches){const c=document.createElement('div');c.id='cr';document.body.appendChild(c);let x=-100,y=-100,cx=-100,cy=-100;addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY});(function L(){cx+=(x-cx)*.18;cy+=(y-cy)*.18;c.style.transform='translate('+cx+'px,'+cy+'px)';requestAnimationFrame(L)})();document.addEventListener('pointerover',e=>c.classList.toggle('h',!!(e.target.closest&&e.target.closest('a,button,summary'))));
document.querySelectorAll('.hb .btn,.glass .btn,.cta .btn,.tg').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.25)+'px,'+((e.clientY-r.top-r.height/2)*.35)+'px)'});b.addEventListener('pointerleave',()=>{b.style.transform=''})})}
const W=['ajoyib sayt','onlayn doʻkon','Telegram bot','landing sahifa'];let wi=0;const rw=$('rw');
const WK={'Kafe sayti':['Kafeda onlayn bron yo\u02bbq edi, mijozlar faqat telefon qilardi.','Menyu, stol bron qilish va xaritali sayt yasadik.','Sayt tayyor, mijozlar onlayn murojaat qila boshladi.'],'Fitnes klub':['Narxlar va jadval odamlarga tushunarsiz edi.','Narxlar, mashg\u02bbulot jadvali va onlayn yozilish qo\u02bbshildi.','Sayt tayyor, mijozlar onlayn murojaat qila boshladi.'],'Kiyim do\u02bbkoni':['Savdo faqat ijtimoiy tarmoqda edi.','Katalog, savat va buyurtma tizimi bo\u02bblgan sayt yasadik.','Sayt tayyor, mijozlar onlayn murojaat qila boshladi.']};
const md=$('md'),cm=()=>md.classList.remove('on');
document.querySelectorAll('.wk').forEach(c=>c.addEventListener('click',()=>{const d=WK[c.querySelector('h3').textContent.trim()];if(!d)return;$('mt').textContent=c.querySelector('h3').textContent;$('m1').textContent=d[0];$('m2').textContent=d[1];$('m3').textContent=d[2];md.classList.add('on')}));
$('mx').addEventListener('click',cm);$('mb').addEventListener('click',cm);md.addEventListener('click',e=>{if(e.target===md)cm()});addEventListener('keydown',e=>{if(e.key==='Escape')cm()});
const T=[["Maxfiylik siyosati","Политика конфиденциальности","Privacy policy"],["Oʻzingizga mos paketni tanlang","Выберите подходящий пакет","Pick the package that suits you"],["Toʻrt oddiy qadam","Четыре простых шага","Four simple steps"],["Yaqinda tayyorlangan loyihalardan namunalar","Примеры недавних проектов","Samples of recent projects"],["Siz xavotirsiz ishlashingiz uchun","Чтобы вы работали спокойно","So you can work worry-free"],["Maʼlumotlaringizni qoldiring, siz bilan bogʻlanamiz","Оставьте данные, и мы свяжемся с вами","Leave your details and we will contact you"],["Javobini topa olmasangiz, bizga yozing","Не нашли ответ? Напишите нам","Can't find the answer? Write to us"],["Soʻrov yuboring, biz bugunoq javob beramiz.","Отправьте заявку, ответим уже сегодня.","Send a request and we will reply today."],["Narxlarni koʻrish →","Смотреть цены →","See prices →"],["Narxlar","Цены","Pricing"],["Kafe sayti","Сайт кафе","Cafe website"],["Menyu, bron qilish, xarita","Меню, бронь, карта","Menu, booking, map"],["Fitnes klub","Фитнес-клуб","Fitness club"],["Narxlar, jadval, onlayn yozilish","Цены, расписание, онлайн-запись","Prices, schedule, online sign-up"],["Kiyim doʻkoni","Магазин одежды","Clothing store"],["Katalog, savat, buyurtma","Каталог, корзина, заказ","Catalog, cart, orders"],["Ish boshlashdan oldin shartnoma tuzamiz.","Перед началом работ заключаем договор.","We sign a contract before starting."],["Pulni ish bosqichlariga qarab toʻlaysiz.","Платите по этапам работы.","You pay as the work progresses."],["Topshirgandan keyin 1 oy bepul qoʻllab-quvvatlaymiz.","После сдачи 1 месяц бесплатной поддержки.","1 month of free support after delivery."],["Kelishilgan kunda sayt tayyor boʻladi.","Сайт будет готов в согласованный день.","Your site is ready on the agreed day."],["Narxlardan birini bosasiz.","Выбираете один из пакетов.","You pick one of the packages."],["Formani toʻldirasiz.","Заполняете форму.","You fill in the form."],["Dizayn va dasturlash.","Дизайн и разработка.","Design and development."],["Sayt tayyor va onlayn!","Сайт готов и онлайн!","Your site is live!"],["Biz — Pixel Craft jamoasi, web-dasturchi va dizaynerlar. Har bir saytni gʻoyadan tortib ishga tushirishgacha shaxsan nazorat qilamiz.","Мы — команда Pixel Craft: веб-разработчики и дизайнеры. Лично ведём каждый сайт от идеи до запуска.","We are the Pixel Craft team of web developers and designers. We personally oversee every site from idea to launch."],["Sayt necha kunda tayyor boʻladi?","За сколько дней будет готов сайт?","How long does a website take?"],["Paketga qarab odatda 2 kundan 14 kungacha.","В зависимости от пакета, обычно от 2 до 14 дней.","Usually 2 to 14 days, depending on the package."],["Toʻlov qanday amalga oshiriladi?","Как происходит оплата?","How does payment work?"],["Ish boshlashda 50% oldindan, qolgani sayt topshirilganda.","50% предоплата при старте, остальное при сдаче сайта.","50% upfront, the rest when the site is delivered."],["Domen va hosting kerakmi?","Нужны ли домен и хостинг?","Do I need a domain and hosting?"],["Ha, sayt internetda ishlashi uchun kerak. Tanlash va ulashda yordam beramiz.","Да, они нужны для работы сайта в интернете. Поможем выбрать и подключить.","Yes, the site needs them to run online. We help you choose and connect them."],["Keyin oʻzgartirish kiritish mumkinmi?","Можно ли вносить изменения потом?","Can changes be made later?"],["Ha, bepul yordam muddatida oʻzgarishlar kiritib beramiz.","Да, в период бесплатной поддержки вносим правки.","Yes, we make changes during the free support period."],["Yuborish orqali maʼlumotlaringizni siz bilan bogʻlanish uchun ishlatishimizga rozilik bildirasiz.","Отправляя форму, вы соглашаетесь, что мы используем ваши данные для связи с вами.","By submitting you agree that we use your details to contact you."],["Rahmat! Buyurtmangiz yuborildi","Спасибо! Ваш заказ отправлен","Thank you! Your order was sent"],["Tez orada siz bilan bogʻlanamiz.","Скоро свяжемся с вами.","We will contact you soon."],["Qanday sayt kerak? (ixtiyoriy)","Какой сайт нужен? (необязательно)","What site do you need? (optional)"],["© 2026 Pixel Craft. Barcha huquqlar himoyalangan.","© 2026 Pixel Craft. Все права защищены.","© 2026 Pixel Craft. All rights reserved."],["Savolingiz bormi? Yozing 👋","Есть вопрос? Напишите 👋","Got a question? Message us 👋"],["Shunga oʻxshash sayt kerak","Хочу похожий сайт","I want a similar site"],["Muammo","Проблема","Problem"],["Yechim","Решение","Solution"],["Natija","Результат","Result"],["✈ Telegramda yuborish","✈ Отправить в Telegram","✈ Send via Telegram"],
['Narxlar','Цены','Pricing'],['Ishlar','Работы','Works'],['Savollar','Вопросы','FAQ'],['Buyurtma','Заказать','Order'],
['● Zamonaviy saytlar — tez va sifatli','● Современные сайты — быстро и качественно','● Modern websites — fast and high quality'],
['Biznesingiz uchun','Для вашего бизнеса','We build'],['yasaymiz','создаём','for your business'],
['Minimal dizayn, jonli animatsiyalar, telefonga mos. Narxni ko\u02bbring, paketni tanlang va buyurtma bering.','Минималистичный дизайн, живые анимации, удобно на телефоне. Посмотрите цены, выберите пакет и сделайте заказ.','Minimal design, live animations, mobile-friendly. See the prices, pick a package and place an order.'],
['Narxlarni ko\u02bbrish →','Смотреть цены →','See prices →'],
['✓ 3–14 kunda tayyor','✓ Готово за 3–14 дней','✓ Ready in 3–14 days'],['✓ Telefonga mos dizayn','✓ Адаптивный дизайн','✓ Mobile-friendly design'],['✓ Bepul maslahat','✓ Бесплатная консультация','✓ Free consultation'],
['loyiha','проектов','projects'],['mamnun mijoz','довольных клиентов','happy clients'],['kunda tayyor','дней до готовности','days to launch'],
['Ishlarimiz','Наши работы','Our work'],['Kafolatlarimiz','Наши гарантии','Our guarantees'],['Ko\u02bbp so\u02bbraladigan savollar','Частые вопросы','FAQ'],['Qanday ishlaymiz?','Как мы работаем?','How we work'],['Buyurtma berish','Оформить заказ','Place an order'],
['Buyurtma yuborish →','Отправить заказ →','Send order →'],['Ismingiz','Ваше имя','Your name'],['Telefon yoki Telegram','Телефон или Telegram','Phone or Telegram'],['Paket','Пакет','Package'],['Narxi:','Цена:','Price:'],['Tanlash','Выбрать','Choose'],['Eng ommabop','Самый популярный','Most popular'],
['Saytingizni boshlaymizmi?','Начнём ваш сайт?','Shall we start your website?'],['Buyurtma berish →','Заказать →','Order now →'],['Vizitka sayt','Сайт-визитка','Business card site'],['Biznes sayt','Бизнес-сайт','Business site'],['Onlayn do\u02bbkon','Интернет-магазин','Online store'],['Web-ilova','Веб-приложение','Web app'],
['Paket tanlaysiz','Вы выбираете пакет','Choose a package'],['So\u02bbrov yuborasiz','Отправляете заявку','Send a request'],['Yasaymiz','Мы создаём','We build'],['Topshiramiz','Сдаём проект','We deliver'],
['Shartnoma','Договор','Contract'],['Bosqichma-bosqich to\u02bblov','Оплата по этапам','Payment in stages'],['Bepul yordam','Бесплатная поддержка','Free support'],['Muddatga rioya','Соблюдение сроков','On-time delivery'],
['Biz haqimizda','О нас','About us'],
['Qanday sayt kerak?','Какой сайт нужен?','Which site do you need?'],
['Halqani sudrab aylantiring, kerakli sayt turini tanlang, narxini tugma bosib koʻring','Крутите кольцо перетаскиванием, выберите тип сайта и нажмите кнопку для цены','Drag to spin the ring, pick a site type and press the button to see the price']];
const KEYS=new Set(T.map(r=>r[0])),nodes=[];
(()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const p=n.parentNode;if(/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName)||p.closest('h2.rv')||p.id==='rw'||p.closest('#pre'))continue;if(KEYS.has(n.nodeValue.trim()))nodes.push([n,n.nodeValue])}})();
const h2s=[...document.querySelectorAll('h2.rv')].map(h=>[h,h.textContent.replace(/\s+/g,' ').trim()]);
const sp=t=>t.split(' ').map((w,i)=>'<span class="w"><span style="--i:'+i+'">'+w+'</span></span>').join(' ');
const WS={uz:['ajoyib sayt','onlayn do\u02bbkon','Telegram bot','landing sahifa'],ru:['отличный сайт','интернет-магазин','Telegram-бот','лендинг'],en:['a stunning website','an online store','a Telegram bot','a landing page']};
let L='uz';
function setL(l){L=l;const i=l==='ru'?1:2,d={};T.forEach(r=>d[r[0]]=l==='uz'?r[0]:r[i]);nodes.forEach(([n,o])=>{const k=o.trim();n.nodeValue=o.replace(k,d[k])});h2s.forEach(([h,o])=>{h.innerHTML=sp(d[o]||o)});W.splice(0,4,...WS[l]);wi=0;rw.textContent=W[0];document.documentElement.lang=l;$('lg').textContent=l.toUpperCase();if(window.updateRotundaLang)window.updateRotundaLang(l);if(window.updateRingLang)window.updateRingLang(l)}
$('lg').addEventListener('click',()=>setL(L==='uz'?'ru':L==='ru'?'en':'uz'));
setInterval(()=>{rw.classList.add('o');setTimeout(()=>{wi=(wi+1)%W.length;rw.textContent=W[wi];rw.classList.remove('o')},380)},2800);
const hr=document.querySelector('.hero');if(hr)hr.addEventListener('pointermove',e=>{const r=hr.getBoundingClientRect();hr.style.setProperty('--gx',e.clientX-r.left+'px');hr.style.setProperty('--gy',e.clientY-r.top+'px')});
const sc=document.querySelector('.sc');if(sc&&matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{sc.style.setProperty('--ry',((e.clientX/innerWidth-.5)*9).toFixed(1)+'deg');sc.style.setProperty('--rx',((.5-e.clientY/innerHeight)*6).toFixed(1)+'deg')});
document.querySelectorAll('[data-p]').forEach(b=>b.addEventListener('click',()=>{$('pkg').value=b.dataset.p;upd();$('zakaz').scrollIntoView({behavior:'smooth'});setTimeout(()=>$('name').focus({preventScroll:true}),700)}));
const FM={uz:{bad:'Telefon raqam (kamida 9 raqam) yoki @username kiriting.',net:'Yuborib boʻlmadi. Pastdagi tugma orqali Telegramda yuboring.'},ru:{bad:'Введите номер телефона (минимум 9 цифр) или @username.',net:'Не удалось отправить. Отправьте через Telegram кнопкой ниже.'},en:{bad:'Enter a phone number (at least 9 digits) or @username.',net:'Could not send. Please send via Telegram with the button below.'}};
$('frm').addEventListener('submit',async e=>{
 e.preventDefault();
 if($('web').value)return;
 const btn=e.target.querySelector('button[type=submit]'),er=$('err'),fb=$('fb'),m=FM[L]||FM.uz;
 er.classList.remove('show');fb.classList.remove('show');
 const nm=$('name').value.trim(),ph=$('phone').value.trim();
 if(!(ph.replace(/\D/g,'').length>=9||/^@[A-Za-z0-9_]{5,32}$/.test(ph)||/t\.me\//.test(ph))){er.textContent=m.bad;er.classList.add('show');$('phone').focus();return}
 const [n,p]=$('pkg').value.split('|');
 const prText=p==='Kelishilgan'?'Kelishiladi':p+' soʻm';
 const text='Yangi buyurtma\nIsm: '+nm+'\nAloqa: '+ph+'\nPaket: '+n+' ('+prText+')\nIzoh: '+$('msg').value.trim();
 btn.disabled=true;
 try{
  const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),12000);
  const r=await fetch('/api/order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:nm,phone:ph,pkg:n,price:prText,msg:$('msg').value.trim(),lang:L}),signal:ctl.signal});
  clearTimeout(to);
  if(!r.ok)throw new Error('http '+r.status);
  $('ok').classList.add('show');$('frm').reset();upd();
 }catch(_){
  er.textContent=m.net;er.classList.add('show');
  fb.href='https://t.me/pixelcraft_uzz?text='+encodeURIComponent(text);fb.classList.add('show');
 }finally{btn.disabled=false}
});

const tr=$('tr');tr.innerHTML+=tr.innerHTML;
addEventListener('scroll',()=>{$('pg').style.width=scrollY/(document.documentElement.scrollHeight-innerHeight)*100+'%'},{passive:true});
document.querySelectorAll('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}));
$('th').addEventListener('click',()=>{const d=document.documentElement;const cur=d.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');d.dataset.theme=cur==='dark'?'light':'dark'});

/* ===== 3D ring: drag to spin, price only after a button press ===== */
(()=>{
const rg=document.getElementById('rg'),ring=document.getElementById('ringc');if(!rg||!ring)return;
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const ICONS={
 card:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="12" r="2"/><path d="M13 10h5M13 14h4"/></svg>',
 landing:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><path d="M8 14h8"/></svg>',
 business:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="12,2 21,7 21,17 12,22 3,17 3,7"/><polyline points="3,7 12,12 21,7"/><line x1="12" y1="12" x2="12" y2="22"/></svg>',
 shop:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l-1 13H7L6 7Z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>',
 app:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="8 7 3 12 8 17"/><polyline points="16 7 21 12 16 17"/><line x1="14" y1="5" x2="10" y2="19"/></svg>',
 portfolio:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m4 16 5-5 4 4 3-3 4 4"/></svg>',
 cafe:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11h12v4a6 6 0 0 1-12 0v-4Z"/><path d="M16 12h2.5a2.5 2.5 0 0 1 0 5H16"/><path d="M7 5v3M11 4v4"/></svg>',
 edu:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M2 10 12 5l10 5-10 5-10-5Z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/></svg>',
 clinic:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg>',
 blog:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14v16H5z"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
 bot:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 3v4"/><circle cx="9.5" cy="13" r="1"/><circle cx="14.5" cy="13" r="1"/></svg>',
 custom:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.6 5.4L20 11l-5.4 2.6L12 19l-2.6-5.4L4 11l5.4-2.6Z"/></svg>'
};
const TYPES=[
 [ICONS.card,'Vizitka sayt','Kompaniya haqida qisqa va aniq sayt','1 sahifa · 2–3 kun',500000,'Vizitka sayt|500 000'],
 [ICONS.landing,'Landing sahifa','Bitta sahifada hamma narsa: reklama va sotuv uchun','1 sahifa · 3–5 kun',1000000,'Landing|1 000 000'],
 [ICONS.business,'Biznes sayt','Xizmatlar, jamoa, ishlar va aloqa bilan toʻliq sayt','5 sahifagacha · 7–10 kun',3000000,'Biznes sayt|3 000 000'],
 [ICONS.shop,'Onlayn doʻkon','Katalog, savat, buyurtma va toʻlov','Admin panel · 14 kun',4000000,'Onlayn doʻkon|4 000 000'],
 [ICONS.app,'Web-ilova / AI','Maxsus funksional, API va foydalanuvchi kabineti','Kabinet + API · 14 kun',5000000,'Web-ilova|5 000 000'],
 [ICONS.portfolio,'Portfolio sayt','Ish namunalaringiz uchun chiroyli galereya','3 sahifa · 5 kun',1800000,'Portfolio sayt|1 800 000'],
 [ICONS.cafe,'Kafe / restoran','Menyu, stol bron qilish va xarita','Bron tizimi · 7 kun',2500000,'Kafe / restoran|2 500 000'],
 [ICONS.edu,'Taʼlim / kurs sayti','Kurslar, jadval va roʻyxatdan oʻtish','Ariza formasi · 10 kun',3200000,'Taʼlim / kurs sayti|3 200 000'],
 [ICONS.clinic,'Klinika / salon','Xizmatlar va onlayn yozilish','Yozilish tizimi · 10 kun',3200000,'Klinika / salon|3 200 000'],
 [ICONS.blog,'Blog / yangiliklar','Maqolalar, toifalar va obuna','Admin panel · 10 kun',2200000,'Blog / yangiliklar|2 200 000'],
 [ICONS.bot,'Telegram bot + sayt','Sayt bilan bogʻlangan avtomatik bot','Bot + sayt · 14 kun',4000000,'Telegram bot + sayt|4 000 000'],
 [ICONS.custom,'Maxsus loyiha','Boshqa gʻoyangiz bormi? Birga oʻylab topamiz','Narx kelishiladi',0,'Maxsus loyiha|Kelishilgan']
];
const N=TYPES.length,STEP=360/N,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const UI={
 uz:{btn:'Narxni koʻrish',hide:'Yashirish',from:'dan boshlab',neg:'Kelishiladi',ord:'Buyurtma berish →',sum:'soʻm',lbl:'Sayt turi: ',pr:'Narxi: '},
 ru:{btn:'Узнать цену',hide:'Скрыть',from:'от',neg:'Договорная',ord:'Заказать →',sum:'сум',lbl:'Тип сайта: ',pr:'Цена: '},
 en:{btn:'See price',hide:'Hide',from:'from',neg:'Custom quote',ord:'Order now →',sum:'UZS',lbl:'Site type: ',pr:'Price: '}
};
let curLang='uz';
const L_T={
 ru:[['Сайт-визитка','Короткий и точный сайт о компании','1 стр. · 2–3 дня'],['Лендинг','Всё на одной странице: для рекламы и продаж','1 стр. · 3–5 дней'],['Бизнес-сайт','Услуги, команда, работы и контакты','До 5 стр. · 7–10 дней'],['Интернет-магазин','Каталог, корзина, заказы и оплата','Админ-панель · 14 дней'],['Веб-приложение / AI','API, личный кабинет и сложная логика','Кабинет + API · 14 дней'],['Портфолио','Красивая галерея ваших работ','3 стр. · 5 дней'],['Кафе / ресторан','Меню, бронь столов и карта','Система брони · 7 дней'],['Образование / курсы','Курсы, расписание и запись','Форма заявки · 10 дней'],['Клиника / салон','Услуги и онлайн-запись','Онлайн-запись · 10 дней'],['Блог / новости','Статьи, категории и подписка','Админ-панель · 10 дней'],['Telegram-бот + сайт','Автоматический бот в связке с сайтом','Бот + сайт · 14 дней'],['Особый проект','Есть своя идея? Сделаем под ключ','Цена договорная']],
 en:[['Business card site','Compact and clear company overview','1 page · 2–3 days'],['Landing page','All-in-one page for ads and sales','1 page · 3–5 days'],['Business site','Services, team, portfolio and contacts','Up to 5 pages · 7–10 days'],['Online store','Catalog, cart, orders and payments','Admin panel · 14 days'],['Web app / AI','Custom logic, API and user dashboard','Dashboard + API · 14 days'],['Portfolio site','Elegant gallery for your work','3 pages · 5 days'],['Cafe / restaurant','Menu, table booking and map','Booking · 7 days'],['Education / courses','Courses, schedule and enrollment','Lead form · 10 days'],['Clinic / salon','Services and online booking','Booking · 10 days'],['Blog / news','Articles, categories and subscription','Admin panel · 10 days'],['Telegram bot + site','Automated bot synced with website','Bot + site · 14 days'],['Custom project','Have another idea? Let us build it','Custom quote']]
};
const getTitle=i=>curLang==='uz'?TYPES[i][1]:L_T[curLang][i][0];
const getDesc=i=>curLang==='uz'?TYPES[i][2]:L_T[curLang][i][1];
const getTag=i=>curLang==='uz'?TYPES[i][3]:L_T[curLang][i][2];

TYPES.forEach((t,i)=>{
 const c=document.createElement('div');c.className='rcard';c.style.cssText='--i:'+i+';--s:'+STEP+'deg';
 c.innerHTML='<div class="rhead"><span class="ric" aria-hidden="true">'+t[0]+'</span><span class="rnum">'+String(i+1).padStart(2,'0')+'</span></div><h3>'+t[1]+'</h3><p>'+t[2]+'</p><div class="rtag">'+t[3]+'</div><button class="btn o rb" type="button">'+UI.uz.btn+'</button><div class="pbx"><div class="pin"><small>'+(t[4]?UI.uz.from:'')+'</small><b></b><button class="btn ord" type="button">'+UI.uz.ord+'</button></div></div>';
 ring.appendChild(c);
});
const cards=[...ring.children],nameEl=document.getElementById('rname');
let a=0,v=0,drag=false,lx=0,hov=false,tgt=null,vis=true,open=-1,fi=-1;
const goTo=i=>{const base=-i*STEP;tgt=base+360*Math.round((a-base)/360)};
function showPrice(c,t){
 const b=c.querySelector('.pin b'),u=UI[curLang];
 if(!t[4]){b.textContent=u.neg;return}
 const st=performance.now();
 (function f(n){const k=Math.min((n-st)/900,1),e=1-Math.pow(1-k,3);b.textContent=fmt(Math.round(t[4]*e))+' '+u.sum;if(k<1&&c.classList.contains('open'))requestAnimationFrame(f)})(st);
}
function toggle(i){
 const was=cards[i].classList.contains('open'),u=UI[curLang];
 cards.forEach(c=>{c.classList.remove('open');c.querySelector('.rb').textContent=u.btn;c.querySelector('.pin b').textContent=''});open=-1;
 if(!was){const c=cards[i];c.classList.add('open');c.querySelector('.rb').textContent=u.hide;open=i;goTo(i);showPrice(c,TYPES[i])}
}
function order(i){
 const t=TYPES[i],sel=$('pkg'),u=UI[curLang];
 let val=t[5];if(!val||![...sel.options].some(o=>o.value===val))val='Maxsus loyiha|Kelishilgan';
 sel.value=val;
 $('sum').textContent=t[4]?fmt(t[4])+' '+u.sum:u.neg;
 $('msg').value=u.lbl+getTitle(i)+(t[4]?'. '+u.pr+fmt(t[4])+' '+u.sum:'');
 $('zakaz').scrollIntoView({behavior:'smooth'});
 setTimeout(()=>$('name')?.focus({preventScroll:true}),600);
}
window.updateRingLang=l=>{
 curLang=UI[l]?l:'uz';const u=UI[curLang];
 cards.forEach((c,i)=>{
  c.querySelector('h3').textContent=getTitle(i);
  c.querySelector('p').textContent=getDesc(i);
  c.querySelector('.rtag').textContent=getTag(i);
  c.querySelector('.rb').textContent=c.classList.contains('open')?u.hide:u.btn;
  c.querySelector('.pin small').textContent=TYPES[i][4]?u.from:'';
  c.querySelector('.ord').textContent=u.ord;
  if(c.classList.contains('open'))c.querySelector('.pin b').textContent=TYPES[i][4]?fmt(TYPES[i][4])+' '+u.sum:u.neg;
 });
 if(fi>=0&&nameEl)nameEl.textContent=getTitle(fi);
};
ring.addEventListener('click',e=>{const c=e.target.closest('.rcard');if(!c)return;const i=cards.indexOf(c);if(e.target.closest('.rb'))toggle(i);else if(e.target.closest('.ord'))order(i);else if(i!==fi)goTo(i)});
rg.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;drag=true;lx=e.clientX;v=0;tgt=null;rg.setPointerCapture(e.pointerId);rg.classList.add('grab')});
rg.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-lx;lx=e.clientX;a+=dx*.35;v=dx*.35});
['pointerup','pointercancel'].forEach(ev=>rg.addEventListener(ev,()=>{drag=false;rg.classList.remove('grab')}));
rg.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hov=true});rg.addEventListener('pointerleave',()=>{hov=false});
document.getElementById('rprev').addEventListener('click',()=>goTo(((fi-1)%N+N)%N));
document.getElementById('rnext').addEventListener('click',()=>goTo((fi+1)%N));
new IntersectionObserver(es=>{vis=es[0].isIntersecting},{threshold:0}).observe(rg);
(function frame(){requestAnimationFrame(frame);if(!vis)return;
 if(!drag){if(tgt!==null){a+=(tgt-a)*.12;if(Math.abs(tgt-a)<.05){a=tgt;tgt=null}}else{a+=v;v*=.94;if(!rm&&!hov&&open<0&&Math.abs(v)<.05)a+=.1}}
 ring.style.setProperty('--a',a.toFixed(2)+'deg');
 const f=((Math.round(-a/STEP)%N)+N)%N;
 cards.forEach((c,i)=>{const cs=Math.cos((i*STEP+a)*Math.PI/180);c.style.opacity=(.38+.62*Math.max(0,cs)).toFixed(2);c.classList.toggle('front',i===f)});
 if(f!==fi){fi=f;nameEl.textContent=getTitle(f)}
})();
})();

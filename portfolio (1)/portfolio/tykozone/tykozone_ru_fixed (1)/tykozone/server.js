// Tykozone — պարզ սերվեր (Node 18+, առանց արտաքին փաթեթների)
// Գործարկում՝  ADMIN_PASSWORD=քո_գաղտնաբառը node server.js
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
const TG_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';   // ընտրովի՝ ծանուցում Telegram-ով
const TG_CHAT = process.env.TELEGRAM_CHAT_ID || '';

// Քարտային վճարում (ArCa / Inecobank-ի նման՝ REST register.do ձևաչափով gateway)
const PAY_API = (process.env.PAY_API_URL || '').replace(/\/$/, '');   // օր.՝ https://ipaytest.arca.am:8445/payment/rest
const PAY_USER = process.env.PAY_USER || '';
const PAY_PASS = process.env.PAY_PASS || '';
const PAY_CURRENCY = process.env.PAY_CURRENCY || '051';                // 051 = AMD
const PAY_MULT = +(process.env.PAY_AMOUNT_MULT || 100);                // գումարը՝ նվազագույն միավորով
const SITE_URL = (process.env.SITE_URL || '').replace(/\/$/, '');      // օր.՝ https://tykozone.am
const PAY_LINK = process.env.PAY_LINK_URL || '';                       // ընտրովի՝ պատրաստի վճարման հղում (բանկի/Idram/Telcell էջ), եթե gateway-ը չկա
const CARD_ON = !!(PAY_API && PAY_USER && PAY_PASS && SITE_URL);
// IDBank (idbank.am)՝ բանկից ստացված gateway-ի հասցեն և տվյալները դրվում են PAY_API_URL / PAY_USER / PAY_PASS-ում։
// Քարտերի կցում՝ յուրաքանչյուր հաճախորդ ունի clientId, և բանկի էջում կարող է պահել/ընտրել տարբեր քարտեր (bindings)։
// Թեստային ռեժիմ՝ երբ իրական gateway չկա, սերվերը ինքն է խաղում «բանկի» դերը (ոչ իրական գումար). Անջատել՝ PAY_MODE=off
const DEMO = !CARD_ON && !PAY_LINK && process.env.PAY_MODE !== 'off';
const BINDINGS_ON = (CARD_ON || DEMO) && process.env.PAY_BINDINGS !== '0';
const clientIdOf = (email) => 'u_' + crypto.createHash('sha256').update(email).digest('hex').slice(0, 24);

// Հաշիվները/սեսիաները/պատվերները պահվում են նախագծի պանակից ԴՈՒՐՍ (../tykozone_data), որպեսզի նոր տարբերակի zip-ը
// բացելիս կամ պանակը փոխարինելիս հաշիվները չկորչեն (այլապես օգտատերը դուրս է ընկնում, ու պետք է նորից գրանցվել)։
const OLD_DATA_DIR = path.join(__dirname, 'data');
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', 'tykozone_data');
if (!process.env.DATA_DIR && !fs.existsSync(DATA_DIR) && fs.existsSync(OLD_DATA_DIR)) {
  try { fs.cpSync(OLD_DATA_DIR, DATA_DIR, { recursive: true }); console.log('Հին data/ պանակը տեղափոխվեց՝', DATA_DIR); } catch (e) { console.error('data/ տեղափոխման սխալ', e.message); }
}
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const SESSIONS_FILE = path.join(DATA_DIR, 'sessions.json');
fs.mkdirSync(DATA_DIR, { recursive: true });

const STATIC = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/index.html': ['index.html', 'text/html; charset=utf-8'],
  '/style.css': ['style.css', 'text/css; charset=utf-8'],
  '/script.js': ['script.js', 'text/javascript; charset=utf-8'],
  '/i18n.js': ['i18n.js', 'text/javascript; charset=utf-8'],
  '/seller': ['seller.html', 'text/html; charset=utf-8'],
  '/seller.html': ['seller.html', 'text/html; charset=utf-8'],
  '/product': ['product.html', 'text/html; charset=utf-8'],
  '/product.html': ['product.html', 'text/html; charset=utf-8'],
  '/account': ['account.html', 'text/html; charset=utf-8'],
  '/account.html': ['account.html', 'text/html; charset=utf-8'],
  '/panel': ['panel.html', 'text/html; charset=utf-8'],
  '/panel.html': ['panel.html', 'text/html; charset=utf-8'],
  '/seller-panel': ['seller-panel.html', 'text/html; charset=utf-8'],
  '/seller-panel.html': ['seller-panel.html', 'text/html; charset=utf-8'],
};

const readOrders = () => { try { return JSON.parse(fs.readFileSync(ORDERS_FILE, 'utf8')); } catch (e) { return []; } };
const writeOrders = (o) => fs.writeFileSync(ORDERS_FILE, JSON.stringify(o, null, 2));
// Ապրանքները և վաճառողների նկարները նույնպես պահվում են data պանակում (նախագծից դուրս)։ Առաջին գործարկմանը
// products.json-ը պատճենվում է փաթեթի products.json-ից, իսկ հին images/sellers/ նկարները՝ նոր պանակ։
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const SELLER_IMG_DIR = path.join(DATA_DIR, 'seller_images');
fs.mkdirSync(SELLER_IMG_DIR, { recursive: true });
if (!fs.existsSync(PRODUCTS_FILE)) fs.copyFileSync(path.join(__dirname, 'products.json'), PRODUCTS_FILE);
try {
  const oldImgs = path.join(__dirname, 'images', 'sellers');
  if (fs.existsSync(oldImgs)) for (const f of fs.readdirSync(oldImgs)) { const t = path.join(SELLER_IMG_DIR, f); if (!fs.existsSync(t)) fs.copyFileSync(path.join(oldImgs, f), t); }
} catch (e) { console.error('Նկարների տեղափոխման սխալ', e.message); }
// /images/... ճանապարհը՝ վաճառողի նկարները՝ data-ից, մնացածը՝ փաթեթից
const imageFile = (rel) => (/^images\/sellers\//i.test(rel) ? path.join(SELLER_IMG_DIR, path.basename(rel)) : path.join(__dirname, rel));
const allProducts = () => JSON.parse(fs.readFileSync(PRODUCTS_FILE, 'utf8'));
// Ապրանքի անունները ռուսերեն/անգլերեն (խմբագրվում են վաճառողի էջից); պատվերների տողերին կցվում են ընթացիկ թարգմանությունները
const nm3 = (pr) => ({ ...(pr && pr.nameRu ? { nameRu: pr.nameRu } : {}), ...(pr && pr.nameEn ? { nameEn: pr.nameEn } : {}),
  ...(pr && pr.categoryRu ? { categoryRu: pr.categoryRu } : {}), ...(pr && pr.categoryEn ? { categoryEn: pr.categoryEn } : {}) });
const saveProducts = (list) => { fs.writeFileSync(PRODUCTS_FILE + '.tmp', JSON.stringify(list, null, 2)); fs.renameSync(PRODUCTS_FILE + '.tmp', PRODUCTS_FILE); };
// Ապրանքի ունիկալ կոդ (0001, 0002 ...)՝ ավտոմատ է տրվում և երբեք չի կրկնվում
const nextCode = (list) => {
  let max = 0;
  for (const x of list) { const m = /^(?:TZ-)?(\d+)$/.exec(String(x.code || '')); if (m) max = Math.max(max, +m[1]); }
  return String(max + 1).padStart(4, '0');
};
// Գործարկման ժամանակ՝ կոդ չունեցողներին կոդ ենք տալիս, կրկնվողներին՝ նոր կոդ
(function ensureProductCodes() {
  try {
    const list = allProducts(); const seen = new Set(); let changed = false;
    for (const x of list) {
      if (x.code && /^TZ-/i.test(String(x.code))) { x.code = String(x.code).replace(/^TZ-/i, ''); changed = true; }   // հին «TZ-» նախածանցը հանում ենք
      if (!x.code || seen.has(x.code)) { x.code = nextCode(list); changed = true; }
      seen.add(x.code);
    }
    if (changed) saveProducts(list);
  } catch (e) { console.error('Կոդերի սխալ', e.message); }
})();
// Չվճարված քարտային պատվերը (ձախողված կամ ժամկետանց) չպետք է ընդմիշտ «պահի» ապրանքի մնացորդը
const UNPAID_TTL = 30 * 60 * 1000;
const isLive = (o) => o.status !== 'awaiting_payment' && o.status !== 'cancelled';
function releaseStock(order, plist) {
  for (const i of order.items) {
    const pp = plist.find((x) => x.id === i.id);
    if (pp && typeof pp.stock === 'number') pp.stock += i.qty;
  }
  order.stockReleased = true;
}
function cancelUnpaid(order, plist) {
  if (order.stockReleased) return;
  releaseStock(order, plist);
  order.status = 'cancelled';
  if (order.payment && order.payment.status !== 'paid') order.payment.status = 'failed';
}
function expireUnpaid() {
  try {
    const orders = readOrders(); const plist = allProducts(); let n = 0;
    for (const o of orders) {
      if (o.status === 'awaiting_payment' && !o.stockReleased && Date.now() - new Date(o.createdAt).getTime() > UNPAID_TTL) { cancelUnpaid(o, plist); n++; }
    }
    if (n) { writeOrders(orders); saveProducts(plist); }
  } catch (e) { console.error('expireUnpaid', e.message); }
}
setInterval(expireUnpaid, 5 * 60 * 1000).unref();
// Կայքում երևում են միայն ակտիվ ապրանքները, իսկ վաճառողինը՝ եթե վաճառողը հաստատված է
function products() {
  const users = readJson(USERS_FILE, {});
  const okSellers = new Set(Object.entries(users).filter(([, u]) => u.seller && u.seller.status === 'approved').map(([e]) => clientIdOf(e)));
  return allProducts().filter((p) => p.active !== false && (!p.sellerId || okSellers.has(p.sellerId)));
}

const hits = new Map();   // IP-ի համար պարզ սահմանափակում՝ 5 պատվեր / րոպե
function limited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < 60000);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > 5;
}

function send(res, code, body, type = 'application/json; charset=utf-8') {
  res.writeHead(code, { 'Content-Type': type, 'X-Content-Type-Options': 'nosniff' });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}

function readBody(req, max = 20000) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', (c) => { size += c.length; if (size > max) { reject(new Error('big')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function isAdmin(req) {
  if (!ADMIN_PASSWORD) return false;
  const h = req.headers.authorization || '';
  if (!h.startsWith('Basic ')) return false;
  const pass = Buffer.from(h.slice(6), 'base64').toString().split(':').slice(1).join(':');
  const a = crypto.createHash('sha256').update(pass).digest();
  const b = crypto.createHash('sha256').update(ADMIN_PASSWORD).digest();
  return crypto.timingSafeEqual(a, b);
}

// Պահեստի աշխատողների հաշիվներ՝ email + գաղտնաբառ (data/warehouse_users.json), ադմինը ավելացնում է /admin էջից
const WH_FILE = path.join(DATA_DIR, 'warehouse_users.json');
const whUsers = () => { try { return JSON.parse(fs.readFileSync(WH_FILE, 'utf8')); } catch (e) { return {}; } };
const whSave = (u) => fs.writeFileSync(WH_FILE, JSON.stringify(u, null, 2));
const whHash = (pw, salt) => crypto.scryptSync(pw, salt, 32).toString('hex');
const ROLES = ['warehouse', 'courier'];
function whAdd(email, pw, role) {
  role = ROLES.includes(role) ? role : 'warehouse';
  const u = whUsers(); const salt = crypto.randomBytes(16).toString('hex');
  u[email] = { salt, hash: whHash(pw, salt), role, createdAt: new Date().toISOString() }; whSave(u);
}
// հին հաշիվները (առանց role) համարվում են պահեստի
(function () { const u = whUsers(); let ch = false; for (const k in u) if (!u[k].role) { u[k].role = 'warehouse'; ch = true; } if (ch) whSave(u); })();
const hasRole = (r) => Object.values(whUsers()).some((x) => x.role === r);
if (!hasRole('warehouse')) {
  whAdd((process.env.WAREHOUSE_EMAIL || 'pahest@tykozone.am').toLowerCase(), process.env.WAREHOUSE_PASSWORD || 'pahest123', 'warehouse');
  console.log('Պահեստի լռելյայն հաշիվ՝ ' + (process.env.WAREHOUSE_EMAIL || 'pahest@tykozone.am') + ' / ' + (process.env.WAREHOUSE_PASSWORD || 'pahest123'));
}
if (!hasRole('courier')) {
  whAdd((process.env.COURIER_EMAIL || 'courier@tykozone.am').toLowerCase(), process.env.COURIER_PASSWORD || 'courier123', 'courier');
  console.log('Առաքչի լռելյայն հաշիվ՝ ' + (process.env.COURIER_EMAIL || 'courier@tykozone.am') + ' / ' + (process.env.COURIER_PASSWORD || 'courier123'));
}
const ROLE_COOKIE = { warehouse: 'wh', courier: 'cr' };
const whSecret = (role) => (process.env.SESSION_SECRET || 'tykozone') + '|' + ROLE_COOKIE[role];
function whCookie(email, role) {
  const exp = Date.now() + 12 * 3600 * 1000; const e64 = Buffer.from(email).toString('base64url');
  return e64 + '.' + exp + '.' + crypto.createHmac('sha256', whSecret(role)).update(e64 + '.' + exp).digest('hex');
}
function roleEmail(req, role) {
  const m = new RegExp('(?:^|;\\s*)' + ROLE_COOKIE[role] + '=([\\w-]+)\\.(\\d+)\\.([a-f0-9]{64})').exec(req.headers.cookie || '');
  if (!m || +m[2] < Date.now()) return null;
  const good = crypto.createHmac('sha256', whSecret(role)).update(m[1] + '.' + m[2]).digest('hex');
  if (!crypto.timingSafeEqual(Buffer.from(m[3]), Buffer.from(good))) return null;
  const email = Buffer.from(m[1], 'base64url').toString();
  const u = whUsers()[email];
  return u && u.role === role ? email : null;
}

const isWarehouse = (req) => !!roleEmail(req, 'warehouse');
const isCourier = (req) => !!roleEmail(req, 'courier');

// Օրինակելի պատվերներ պահեստի էջի համար՝ երբ դեռ իրական պատվեր չկա (չեն պահվում պատվերների մեջ). Անջատել՝ WAREHOUSE_DEMO_ORDERS=0
const WH_DEMO_FILE = path.join(DATA_DIR, 'warehouse_demo.json');
const WH_DEMO_IDS = [9001, 9002, 9003];
const whDemoDefault = () => ({ 9003: { packed: true, at: new Date(Date.now() - 3600000).toISOString() } });
const whDemoOn = () => process.env.WAREHOUSE_DEMO_ORDERS !== '0' && !readOrders().some(isLive);
// Օրինակելի ռեժիմում 2 ապրանքի մնացորդը ցույց է տրվում քիչ (իրական ապրանքները չեն փոխվում)
function whDemoStockMap(pl) {
  const st = readJson(WH_DEMO_FILE, whDemoDefault());
  if (st.stock) return st.stock;
  const m = {}; if (pl[1]) m[pl[1].id] = 3; if (pl[4]) m[pl[4].id] = 0; return m;
}
function whApplyDemoStock(pl) {
  if (!whDemoOn()) return pl;
  const m = whDemoStockMap(pl);
  return pl.map((p) => (m[p.id] !== undefined ? { ...p, stock: m[p.id], demo: true } : p));
}
function whDemoOrders(pl) {
  if (!pl.length) return [];
  pl = whApplyDemoStock(pl);
  const st = readJson(WH_DEMO_FILE, whDemoDefault()); const ago = (m) => new Date(Date.now() - m * 60000).toISOString();
  const pick = (n, qty) => { const pr = pl[n % pl.length]; return { id: pr.id, name: pr.name, ...nm3(pr), qty, image: pr.image || 'images/1.svg', shop: pr.shop || '', stock: typeof pr.stock === 'number' ? pr.stock : null }; };
  const defs = [
    [9001, 'Արմեն Ավետիսյան', '093 11 22 33', 'Երևան, Արաբկիր, Կոմիտասի 12, բն. 4', false, [pick(0, 1), pick(4, 2)], 25],
    [9002, 'Անի Գրիգորյան', '077 44 55 66', 'Գյումրի, Գարեգին Նժդեհի 8', true, [pick(2, 1)], 140],
    [9003, 'Դավիթ Սարգսյան', '055 77 88 99', 'Վանաձոր, Տիգրան Մեծի 31, բն. 9', false, [pick(1, 1), pick(5, 1), pick(7, 3)], 420],
  ];
  return defs.map(([id, name, phone, address, paid, items, m]) => {
    const s = st[id] || {};
    const stage = s.delivered ? 'delivered' : (s.shipped ? 'shipped' : (s.packed ? 'processing' : 'new'));
    return {
      id, createdAt: ago(m), name, phone, address, cod: !paid, total: 0, demo: true,
      packed: !!s.packed || !!s.shipped || !!s.delivered, packedAt: s.at || null,
      shipped: !!s.shipped || !!s.delivered, items, stage,
    };
  });
}

async function notify(o) {
  if (!TG_TOKEN || !TG_CHAT) return;
  const lines = o.items.map((i) => `• ${i.name} × ${i.qty}`).join('\n');
  const pay = o.payment && o.payment.method === 'card' ? '💳 Վճարված է քարտով' : '💵 Վճարումը՝ ստանալիս';
  const text = `🛒 Նոր պատվեր №${o.id}\n${o.name}, ${o.phone}\n${o.address}\n\n${lines}\n\nԸնդամենը՝ ${o.total} ֏\n${pay}`;
  try {
    await fetch(`https://api.telegram.org/bot${TG_TOKEN}/sendMessage`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: TG_CHAT, text }),
    });
  } catch (e) { console.error('Telegram error', e.message); }
}


// ===== Թեստային «բանկ» (միայն DEMO ռեժիմում) =====
const DEMO_FILE = path.join(DATA_DIR, 'demo_bank.json');   // { cards: {clientId:[...]}, paid: {orderNumber:true}, tokens: {} }
const demoRead = () => { try { return JSON.parse(fs.readFileSync(DEMO_FILE, 'utf8')); } catch (e) { return { cards: {}, paid: {}, tokens: {} }; } };
const demoWrite = (d) => fs.writeFileSync(DEMO_FILE, JSON.stringify(d, null, 2));
const escH = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const brandOfPan = (n) => (n[0] === '4' ? 'VISA' : /^(5[1-5]|2[2-7])/.test(n) ? 'MASTERCARD' : n.startsWith('9051') ? 'ARCA' : 'CARD');

async function demoBank(endpoint, p) {
  const d = demoRead();
  if (endpoint === 'register.do') return { orderId: 'demo-' + p.orderNumber, formUrl: `/demo-bank/pay?o=${encodeURIComponent(p.orderNumber)}&c=${encodeURIComponent(p.clientId || '')}` };
  if (endpoint === 'paymentOrderBinding.do') return { redirect: `/demo-bank/pay?o=${encodeURIComponent(String(p.mdOrder).replace('demo-', ''))}&b=${encodeURIComponent(p.bindingId)}` };
  if (endpoint === 'getBindings.do') return { bindings: (d.cards[p.clientId] || []).map((c) => ({ bindingId: c.id, maskedPan: c.masked, expiryDate: c.expiry, paymentSystem: c.brand, cardholderName: c.holder || '' })) };
  if (endpoint === 'unBindCard.do') {
    for (const k of Object.keys(d.cards)) d.cards[k] = d.cards[k].filter((c) => c.id !== p.bindingId);
    demoWrite(d); return { errorCode: '0' };
  }
  if (endpoint === 'getOrderStatusExtended.do') {
    const num = String(p.orderId).replace('demo-', '');
    const o = readOrders().find((x) => String(x.id) === num);
    return { orderStatus: d.paid[num] ? 2 : 0, amount: o ? o.total * PAY_MULT : undefined };
  }
  throw new Error('demo: unknown endpoint ' + endpoint);
}

function demoPage(title, body) {
  return `<!DOCTYPE html><html lang="hy"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escH(title)}</title>
<style>body{font-family:system-ui,sans-serif;background:#f2f5fb;margin:0;display:grid;place-items:center;min-height:100vh}
.box{background:#fff;border-radius:16px;padding:24px;width:min(380px,92vw);box-shadow:0 6px 24px rgba(14,28,56,.12)}
h1{font-size:1.2rem;margin:0 0 6px}.t{background:#fff3cd;color:#6b5200;border-radius:8px;padding:8px 10px;font-size:.82rem;margin:10px 0}
input[type=text],input[type=password]{width:100%;box-sizing:border-box;padding:11px;border:1px solid #d6dfee;border-radius:10px;margin:6px 0;font-size:1rem}
.row{display:flex;gap:8px}.btn{width:100%;padding:12px;border:0;border-radius:10px;background:#2f5fb3;color:#fff;font-size:1rem;cursor:pointer;margin-top:8px}
input.cvc,input[name=cvc]{-webkit-text-security:disc;text-security:disc}
a{color:#2f5fb3}.err{color:#b00020;font-size:.9rem}label{font-size:.9rem}</style></head><body><div class="box">${body}</div></body></html>`;
}
const CARD_INPUT_JS = `<script>
(function(){
  var q=function(n){return document.querySelector('input[name="'+n+'"]')};
  var digits=function(v){return String(v||'').replace(/\\D/g,'')};
  var pan=q('pan'),exp=q('exp'),cvc=q('cvc');
  if(pan)pan.addEventListener('input',function(){var d=digits(pan.value).slice(0,19);pan.value=d.replace(/(.{4})/g,'$1 ').trim();});
  if(exp){
    var chk=function(){
      var m=exp.value.match(/^(\\d{2})\\/(\\d{2})$/);
      if(!m){exp.setCustomValidity(exp.value?'Գրիր ժամկետը MM/YY ձևով (օր.՝ 12/30)':'');return;}
      var now=new Date(),y=2000+ +m[2],mo=+m[1];
      exp.setCustomValidity(y<now.getFullYear()||(y===now.getFullYear()&&mo<now.getMonth()+1)?'Քարտի ժամկետը լրացել է':'');
    };
    exp.maxLength=7;
    exp.addEventListener('input',function(){
      var d=digits(exp.value).slice(0,6);
      if(d.length===6)d=d.slice(0,2)+d.slice(4);
      if(d.length>=1&&d[0]>'1')d='0'+d;
      if(d.length>=2){ if(d[0]==='0'&&d[1]==='0')d='0'; else if(d[0]==='1'&&d[1]>'2')d='1'; }
      d=d.slice(0,4);
      exp.value=d.length>2?d.slice(0,2)+'/'+d.slice(2):d;
      chk();
    });
    exp.addEventListener('blur',chk);
    chk();
  }
  if(cvc)cvc.addEventListener('input',function(){cvc.value=digits(cvc.value).slice(0,4);});
  document.querySelectorAll('input[name="cvc"]').forEach(function(i){i.addEventListener('input',function(){i.value=digits(i.value).slice(0,4);});});
})();
</script>`;
const demoCardForm = (action, hidden, err, withSave, amountLine) => demoPage('Թեստային բանկ',
  `<h1>🏦 Թեստային բանկի էջ</h1>${amountLine || ''}<div class="t">ԹԵՍՏԱՅԻՆ ռեժիմ. իրական գումար չի գանձվում։ Մի մուտքագրիր քո իրական քարտը․ օգտագործիր թեստային՝ <b>4111 1111 1111 1111</b>, <b>5555 5555 5555 4444</b>։ Սերվերը պահում է միայն քարտի քողարկված համարը։</div>
  ${err ? `<p class="err">${escH(err)}</p>` : ''}
  <form method="POST" action="${action}" autocomplete="off">${hidden}
  <input type="text" name="holder" placeholder="Անուն Ազգանուն" autocomplete="off" maxlength="60" required>
  <input type="text" name="pan" placeholder="Քարտի համար" inputmode="numeric" maxlength="23" required>
  <div class="row"><input type="text" name="exp" placeholder="MM/YY" inputmode="numeric" maxlength="5" required><input type="text" name="cvc" class="cvc" placeholder="CVC" maxlength="4" inputmode="numeric" pattern="\\d{3,4}" autocomplete="off" required></div>
  ${withSave ? '<label><input type="checkbox" name="save" value="1" checked> Պահել քարտը հաջորդ անգամների համար</label>' : ''}
  <button class="btn" type="submit">${withSave ? 'Վճարել' : 'Կցել քարտը'}</button></form>${CARD_INPUT_JS}`);

function parseCardInput(f) {
  const pan = String(f.get('pan') || '').replace(/\D/g, '');
  const m = String(f.get('exp') || '').trim().match(/^(\d{2})\s*\/?\s*(\d{2}|\d{4})$/);
  const holder = String(f.get('holder') || '').trim().replace(/\s+/g, ' ');
  if (holder.length < 3 || !/^[\p{L}][\p{L}\s.'’-]*$/u.test(holder) || !holder.includes(' ')) return { err: 'Գրիր անունը և ազգանունը' };
  if (pan.length < 13 || pan.length > 19) return { err: 'Քարտի համարը սխալ է' };
  if (!m || +m[1] < 1 || +m[1] > 12) return { err: 'Ժամկետը սխալ է (MM/YY)' };
  const exp = m[2].length === 4 ? +m[2] : 2000 + +m[2], now = new Date();
  if (exp > now.getFullYear() + 20) return { err: 'Ժամկետը սխալ է (MM/YY)' };
  if (exp < now.getFullYear() || (exp === now.getFullYear() && +m[1] < now.getMonth() + 1)) return { err: 'Քարտի ժամկետը լրացել է' };
  if (!/^\d{3,4}$/.test(String(f.get('cvc') || ''))) return { err: 'CVC-ն սխալ է' };
  return { pan, expiry: `${exp}${m[1]}`, masked: pan.slice(0, 4) + '**' + pan.slice(-4), brand: brandOfPan(pan), holder: holder.slice(0, 60) };
}
const addDemoCard = (d, clientId, c) => {
  d.cards[clientId] = d.cards[clientId] || [];
  const ex = d.cards[clientId].find((x) => x.masked === c.masked && x.expiry === c.expiry);
  if (ex) return ex;
  const card = { id: crypto.randomBytes(8).toString('hex'), masked: c.masked, expiry: c.expiry, brand: c.brand, holder: c.holder };
  d.cards[clientId].push(card); return card;
};
const formOf = async (req) => new URLSearchParams(await readBody(req));

async function demoBankRoutes(req, res, url, p) {
  const redirect = (loc) => { res.writeHead(302, { Location: loc }); res.end(); };
  const html = (code, h) => send(res, code, h, 'text/html; charset=utf-8');
  // Վճարման էջ
  if (p === '/demo-bank/pay') {
    const o = String(url.searchParams.get('o') || '').replace(/\D/g, '');
    const order = readOrders().find((x) => String(x.id) === o);
    if (!order || order.payment.status === 'paid') return redirect(`/payment/return?o=${o}`);
    const amountLine = `<p>Պատվեր №${escH(o)} · <b>${order.total.toLocaleString('hy-AM')} ֏</b></p>`;
    const clientId = String(url.searchParams.get('c') || '').replace(/[^\w-]/g, '');
    const bindingId = String(url.searchParams.get('b') || '').replace(/[^\w-]/g, '');
    if (req.method === 'GET') {
      if (bindingId) {
        return html(200, demoPage('Թեստային բանկ', `<h1>🏦 Պահված քարտով վճարում</h1>${amountLine}<div class="t">ԹԵՍՏԱՅԻՆ ռեժիմ</div>
          <form method="POST" action="/demo-bank/pay?o=${o}&b=${bindingId}"><input type="password" name="cvc" placeholder="CVC" maxlength="4" inputmode="numeric" required><button class="btn" type="submit">Վճարել</button></form>
          <p><a href="/payment/return?o=${o}&cancel=1">Չեղարկել</a></p>`));
      }
      return html(200, demoCardForm(`/demo-bank/pay?o=${o}&c=${clientId}`, '', '', true, amountLine));
    }
    const f = await formOf(req);
    if (bindingId) {
      if (!/^\d{3,4}$/.test(f.get('cvc') || '')) return redirect(`/demo-bank/pay?o=${o}&b=${bindingId}`);
    } else {
      const c = parseCardInput(f);
      if (c.err) return html(200, demoCardForm(`/demo-bank/pay?o=${o}&c=${clientId}`, '', c.err, true, amountLine));
      if (f.get('save') && clientId) { const d0 = demoRead(); addDemoCard(d0, clientId, c); demoWrite(d0); }
    }
    const d = demoRead(); d.paid[o] = true; demoWrite(d);
    return redirect(`/payment/return?o=${o}`);
  }
  // Նոր քարտի կցում (առանց վճարման)
  if (p === '/demo-bank/add') {
    const t = String(url.searchParams.get('t') || '').replace(/[^\w-]/g, '');
    const d = demoRead(); const tk = d.tokens[t];
    if (!tk || Date.now() - tk.at > 15 * 60 * 1000) return html(400, demoPage('Սխալ', '<h1>Հղումը ժամկետանց է</h1><p><a href="/">Վերադառնալ կայք</a></p>'));
    if (req.method === 'GET') return html(200, demoCardForm(`/demo-bank/add?t=${t}`, '', '', false, '<p>Նոր քարտի կցում</p>'));
    const c = parseCardInput(await formOf(req));
    if (c.err) return html(200, demoCardForm(`/demo-bank/add?t=${t}`, '', c.err, false, '<p>Նոր քարտի կցում</p>'));
    addDemoCard(d, tk.clientId, c); delete d.tokens[t]; demoWrite(d);
    return redirect('/?card=added');
  }
  return send(res, 404, 'Not found', 'text/plain; charset=utf-8');
}

async function bankCall(endpoint, params) {
  if (DEMO) return demoBank(endpoint, params);
  const r = await fetch(`${PAY_API}/${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ userName: PAY_USER, password: PAY_PASS, ...params }).toString(),
    signal: AbortSignal.timeout(15000),
  });
  return r.json();
}

async function createOrder(req, res) {
  const ip = req.socket.remoteAddress;
  const userEmail = sessionEmail(req);   // պատվեր կարող են անել միայն մուտք գործածները
  if (!userEmail) return send(res, 401, { error: 'Գնելու համար մուտք գործիր կամ գրանցվիր' });
  if (limited(ip)) return send(res, 429, { error: 'Շատ հարցումներ։ Փորձիր մի փոքր ուշ։' });
  let b;
  try { b = JSON.parse(await readBody(req)); } catch (e) { return send(res, 400, { error: 'Սխալ տվյալներ' }); }

  const uu = readJson(USERS_FILE, {})[userEmail] || {};
  const name = String(b.name || uu.name || userEmail).trim().slice(0, 100);
  let phone = String(b.phone || uu.phone || '').trim().slice(0, 30);
  if (!/^[+\d][\d\s()\-]{5,}$/.test(phone)) phone = '';
  const address = String(b.address || '').trim().slice(0, 300) || '—';
  if (!Array.isArray(b.items) || !b.items.length || b.items.length > 50) return send(res, 400, { error: 'Զամբյուղը դատարկ է' });

  // Գները վերցվում են սերվերից, ոչ թե հաճախորդից
  expireUnpaid();
  const catalog = products();
  const items = [];
  for (const it of b.items) {
    const p = catalog.find((x) => x.id === +it.id);
    const qty = Math.floor(+it.qty);
    if (!p || !(qty >= 1 && qty <= 99)) return send(res, 400, { error: 'Սխալ ապրանք' });
    if (p.sellerId && p.sellerId === clientIdOf(userEmail)) return send(res, 400, { error: 'Սեփական ապրանքը չես կարող գնել' });
    items.push({ id: p.id, name: p.name, price: p.price, qty, ...(p.sellerId ? { sellerId: p.sellerId } : {}) });
  }
  // Պահեստի մնացորդի ստուգում և նվազեցում
  const plist = allProducts();
  const want = {};
  for (const i of items) want[i.id] = (want[i.id] || 0) + i.qty;
  for (const id of Object.keys(want)) {
    const pp = plist.find((x) => x.id === +id);
    if (pp && typeof pp.stock === 'number' && want[id] > pp.stock)
      return send(res, 400, { error: pp.stock > 0 ? `«${pp.name}» ապրանքից մնացել է ընդամենը ${pp.stock} հատ` : `«${pp.name}» ապրանքը սպառվել է` });
  }
  for (const id of Object.keys(want)) {
    const pp = plist.find((x) => x.id === +id);
    if (pp && typeof pp.stock === 'number') pp.stock -= want[id];
  }
  saveProducts(plist);
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const card = b.payment === 'card';
  if (card && !CARD_ON && !PAY_LINK && !DEMO) return send(res, 400, { error: 'Քարտով վճարումը հասանելի չէ' });

  const orders = readOrders();
  const order = {
    id: (orders.length ? Math.max(...orders.map((o) => o.id)) : 1000) + 1,
    createdAt: new Date().toISOString(),
    status: card ? 'awaiting_payment' : 'new',
    name, phone, address, items, total, email: userEmail,
    payment: { method: card ? 'card' : 'cod', status: card ? 'pending' : 'on_delivery' },
  };
  orders.push(order);
  writeOrders(orders);

  // Հիշում ենք անունը, հեռախոսը և հասցեն՝ հաջորդ անգամ նորից լրացնել պետք չլինի
  try {
    const users = readJson(USERS_FILE, {});
    const u = users[userEmail];
    if (u) {
      u.name = name; u.phone = phone;
      u.addresses = u.addresses || [];
      if (!u.addresses.some((a) => a.text === address)) {
        u.addresses.unshift({ id: Date.now().toString(36), text: address });
        u.addresses = u.addresses.slice(0, 20);
      }
      writeJson(USERS_FILE, users);
    }
  } catch (e) {}

  if (!card) { notify(order); return send(res, 201, { id: order.id, total }); }

  if (card && !CARD_ON && PAY_LINK) { notify(order); return send(res, 201, { id: order.id, total, paymentUrl: PAY_LINK }); }

  // Քարտ՝ գրանցում ենք վճարումը բանկում և հաճախորդին ուղարկում վճարման էջ
  try {
    const r = await bankCall('register.do', {
      orderNumber: String(order.id),
      amount: String(total * PAY_MULT),
      currency: PAY_CURRENCY,
      returnUrl: `${SITE_URL}/payment/return?o=${order.id}`,
      failUrl: `${SITE_URL}/payment/return?o=${order.id}`,
      description: `Tykozone order ${order.id}`,
      language: 'hy',
      ...(BINDINGS_ON ? { clientId: clientIdOf(userEmail) } : {}),   // բանկի էջում քարտը կարելի է պահել հաջորդ անգամների համար
    });
    if (!r.formUrl || !r.orderId) throw new Error(r.errorMessage || 'register failed');
    const all = readOrders();
    all.find((x) => x.id === order.id).payment.bankOrderId = r.orderId;
    writeOrders(all);
    // Պահված քարտով վճարում՝ բանկը կրկին խնդրում է CVC/3-D Secure իր էջում
    const bindingId = String(b.bindingId || '').replace(/[^\w-]/g, '').slice(0, 100);
    if (BINDINGS_ON && bindingId) {
      try {
        const pb = await bankCall('paymentOrderBinding.do', { mdOrder: r.orderId, bindingId, language: 'hy' });
        if (pb && pb.redirect) return send(res, 201, { id: order.id, total, paymentUrl: pb.redirect });
      } catch (e) { console.error('Binding pay error', e.message); }
    }
    return send(res, 201, { id: order.id, total, paymentUrl: r.formUrl });
  } catch (e) {
    console.error('Payment register error', e.message);
    const all = readOrders();
    const o = all.find((x) => x.id === order.id);
    const pl = allProducts();
    cancelUnpaid(o, pl);
    writeOrders(all); saveProducts(pl);
    return send(res, 502, { error: 'Չհաջողվեց անցնել վճարման։ Փորձիր նորից կամ ընտրիր «վճարել ստանալիս»։' });
  }
}

// Բանկը հաճախորդին վերադարձնում է այստեղ։ Արդյունքը ստուգվում է սերվերից-բանկ, ոչ թե URL-ով։
async function paymentReturn(url, res) {
  const id = +url.searchParams.get('o');
  const orders = readOrders();
  const o = orders.find((x) => x.id === id);
  const back = (ok) => { res.writeHead(302, { Location: `/?pay=${ok ? 'ok' : 'failed'}&o=${id}` }); res.end(); };
  if (!o || !o.payment || o.payment.method !== 'card' || !o.payment.bankOrderId) return back(false);
  if (o.payment.status === 'paid') return back(true);
  let paid = false;
  try {
    const r = await bankCall('getOrderStatusExtended.do', { orderId: o.payment.bankOrderId, language: 'hy' });
    const amountOk = r.amount === undefined || +r.amount === o.total * PAY_MULT;
    paid = +r.orderStatus === 2 && amountOk;           // 2 = վճարված
  } catch (e) { console.error('Payment status error', e.message); }
  const fresh = readOrders();
  const f = fresh.find((x) => x.id === id);
  if (paid && f.payment.status !== 'paid') {
    if (f.stockReleased) {   // վճարումը եկավ ժամկետանց դառնալուց հետո՝ նորից պահում ենք մնացորդը
      const pl = allProducts();
      for (const i of f.items) { const pp = pl.find((x) => x.id === i.id); if (pp && typeof pp.stock === 'number') pp.stock = Math.max(0, pp.stock - i.qty); }
      saveProducts(pl); f.stockReleased = false;
    }
    f.payment.status = 'paid';
    f.payment.paidAt = new Date().toISOString();
    if (DEMO) f.payment.demo = true;
    f.status = 'new';
    writeOrders(fresh);
    notify(f);
  } else if (!paid && f.payment.status !== 'paid') {
    const pl = allProducts();
    cancelUnpaid(f, pl);
    writeOrders(fresh); saveProducts(pl);
  }
  back(paid);
}


// ===== Հաշիվներ (պահվում են սերվերում՝ data/users.json, աշխատում են ցանկացած սարքից) =====
const readJson = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return d; } };
const writeJson = (f, v) => fs.writeFileSync(f, JSON.stringify(v, null, 2));
// ===== Աստղեր (գնահատականներ). Պահվում են data/ratings.json՝ { ապրանքի id: { էլ.փոստ: 1..5 } } =====
const RATINGS_FILE = path.join(DATA_DIR, 'ratings.json');
function ratingStats(all, id) {
  const v = Object.values(all[id] || {}); const n = v.length;
  return { rating: n ? Math.round((v.reduce((a, b) => a + b, 0) / n) * 10) / 10 : 0, ratingCount: n };
}
// Հանրային ցանկ՝ վաճառողի անունով (մարդու) և աստղերով
function publicProducts() {
  const users = readJson(USERS_FILE, {}); const ratings = readJson(RATINGS_FILE, {});
  const names = {};
  for (const [e, u] of Object.entries(users)) names[clientIdOf(e)] = String(u.name || e.split('@')[0]);
  return products().map((p) => {
    const o = { ...p, ...ratingStats(ratings, p.id) };
    if (p.sellerId) o.sellerName = names[p.sellerId] || '';
    return o;
  });
}
async function ratingApi(req, res, p) {
  const email = sessionEmail(req);
  if (!email) return send(res, 401, { error: 'Գնահատելու համար մուտք գործիր' });
  const all = readJson(RATINGS_FILE, {});
  if (p === '/api/my-ratings' && req.method === 'GET') {
    const mine = {}; for (const [id, r] of Object.entries(all)) if (r[email]) mine[id] = r[email];
    return send(res, 200, mine);
  }
  let b; try { b = JSON.parse((await readBody(req)) || '{}'); } catch (e) { return send(res, 400, { error: 'Սխալ տվյալներ' }); }
  const id = +b.productId, stars = Math.floor(+b.stars);
  const prod = products().find((x) => x.id === id);
  if (!prod) return send(res, 404, { error: 'Ապրանքը չգտնվեց' });
  if (!(stars >= 1 && stars <= 5)) return send(res, 400, { error: 'Աստղերը՝ 1–5' });
  if (prod.sellerId && prod.sellerId === clientIdOf(email)) return send(res, 400, { error: 'Սեփական ապրանքը չես կարող գնահատել' });
  all[id] = all[id] || {}; all[id][email] = stars; writeJson(RATINGS_FILE, all);
  return send(res, 200, { mine: stars, ...ratingStats(all, id) });
}
const authHits = new Map();
function authLimited(ip) {   // 20 փորձ / րոպե մեկ IP-ից՝ գաղտնաբառ գուշակելուց պաշտպանվելու համար
  const now = Date.now();
  const arr = (authHits.get(ip) || []).filter((t) => now - t < 60000);
  arr.push(now); authHits.set(ip, arr);
  return arr.length > 20;
}
const pwHash = (pw, salt) => crypto.scryptSync(pw, salt, 64).toString('hex');
const publicUser = (email, u) => ({ email, name: u.name, phone: u.phone || '', addresses: u.addresses || [] });
// Սեսիայի տոկենը ստորագրված է (HMAC)՝ ստուգվում է հենց հաշվի տվյալներով, ուստի sessions.json-ի կորուստը/վերագործարկումը մուտքը չի խանգարում։
// Հին տոկենները (sessions.json-ում) շարունակում են աշխատել։
const SESSION_SECRET = process.env.SESSION_SECRET || '';
const SESSION_DAYS = 365;
const b64u = (t) => Buffer.from(t, 'utf8').toString('base64url');
const sign = (payload, u) => crypto.createHmac('sha256', SESSION_SECRET + u.salt + u.hash).update(payload).digest('base64url');
function sessionEmail(req) {
  const m = (req.headers.authorization || '').match(/^Bearer (\S{20,600})$/);
  if (!m) return null;
  const tok = m[1];
  const users = readJson(USERS_FILE, {});
  if (tok.startsWith('v1.')) {
    const [, e64, exp, sig] = tok.split('.');
    if (!e64 || !exp || !sig) return null;
    let email; try { email = Buffer.from(e64, 'base64url').toString('utf8'); } catch (e) { return null; }
    const u = users[email];
    if (!u || !(+exp > Date.now())) return null;
    const good = sign(e64 + '.' + exp, u);
    return good.length === sig.length && crypto.timingSafeEqual(Buffer.from(good), Buffer.from(sig)) ? email : null;
  }
  const email = readJson(SESSIONS_FILE, {})[tok];
  return email && users[email] ? email : null;
}
function newSession(email) {
  const u = readJson(USERS_FILE, {})[email];
  const e64 = b64u(email);
  const exp = String(Date.now() + SESSION_DAYS * 864e5);
  return 'v1.' + e64 + '.' + exp + '.' + sign(e64 + '.' + exp, u);
}
async function accountApi(req, res, p) {
  const ip = req.socket.remoteAddress || '';
  if (authLimited(ip)) return send(res, 429, { error: 'Too many attempts. Try again in a minute.' });
  let b = {};
  if (req.method !== 'GET') { try { b = JSON.parse(await readBody(req)); } catch (e) { return send(res, 400, { error: 'Bad request' }); } }
  const users = readJson(USERS_FILE, {});

  if (p === '/api/signup') {
    const email = String(b.email || '').trim().toLowerCase().slice(0, 120);
    const pw = String(b.password || '');
    const name = String(b.name || '').trim().slice(0, 60);
    if (!/^\S+@\S+\.\S+$/.test(email)) return send(res, 400, { error: 'Enter a valid email address.' });
    if (pw.length < 6 || pw.length > 200) return send(res, 400, { error: 'Password must be at least 6 characters.' });
    if (users[email]) return send(res, 409, { error: 'An account with this email already exists. Use Sign in.' });
    const salt = crypto.randomBytes(16).toString('hex');
    users[email] = { name: name || email.split('@')[0], salt, hash: pwHash(pw, salt), addresses: [], createdAt: new Date().toISOString() };
    writeJson(USERS_FILE, users);
    return send(res, 201, { ok: true });
  }
  if (p === '/api/signin') {
    const email = String(b.email || '').trim().toLowerCase();
    const u = users[email];
    if (!u) return send(res, 404, { error: 'No account with this email. Use Create account.' });
    const ok = crypto.timingSafeEqual(Buffer.from(pwHash(String(b.password || ''), u.salt), 'hex'), Buffer.from(u.hash, 'hex'));
    if (!ok) return send(res, 401, { error: 'Incorrect password.' });
    const name = String(b.name || '').trim().slice(0, 60);
    if (name) { u.name = name; writeJson(USERS_FILE, users); }
    return send(res, 200, { token: newSession(email), user: publicUser(email, u) });
  }
  const email = sessionEmail(req);
  if (!email) return send(res, 401, { error: 'Not signed in' });
  if (p === '/api/me' && req.method === 'GET') return send(res, 200, publicUser(email, users[email]));
  if (p === '/api/me/addresses' && req.method === 'PUT') {
    const list = Array.isArray(b.addresses) ? b.addresses.slice(0, 20) : [];
    users[email].addresses = list
      .map((a) => ({ id: String(a.id || '').slice(0, 30), text: String(a.text || '').trim().slice(0, 300) }))
      .filter((a) => a.id && a.text);
    writeJson(USERS_FILE, users);
    return send(res, 200, publicUser(email, users[email]));
  }
  if (p === '/api/me/cards' && req.method === 'GET') {
    if (!BINDINGS_ON) return send(res, 200, { enabled: false, cards: [] });
    try {
      const r = await bankCall('getBindings.do', { clientId: clientIdOf(email), language: 'hy' });
      const cards = (r.bindings || []).map((x) => ({
        id: String(x.bindingId), number: String(x.maskedPan || ''), expiry: String(x.expiryDate || ''), brand: String(x.paymentSystem || ''), holder: String(x.cardholderName || ''),
      }));
      return send(res, 200, { enabled: true, cards });
    } catch (e) { console.error('getBindings error', e.message); return send(res, 502, { error: 'Չհաջողվեց բեռնել քարտերը' }); }
  }
  if (p === '/api/me/cards' && req.method === 'POST') {   // «+ Նոր քարտ»
    if (!DEMO) return send(res, 400, { error: 'Նոր քարտը կցվում է վճարման ժամանակ՝ բանկի էջում' });
    const d = demoRead();
    for (const k of Object.keys(d.tokens)) if (Date.now() - d.tokens[k].at > 15 * 60 * 1000) delete d.tokens[k];
    const t = crypto.randomBytes(16).toString('hex');
    d.tokens[t] = { clientId: clientIdOf(email), at: Date.now() };
    demoWrite(d);
    return send(res, 200, { url: `/demo-bank/add?t=${t}` });
  }
  if (p === '/api/me/cards' && req.method === 'DELETE') {
    if (!BINDINGS_ON) return send(res, 400, { error: 'Քարտերը հասանելի չեն' });
    const id = String(b.id || '').replace(/[^\w-]/g, '').slice(0, 100);
    try {
      // Ստուգում ենք՝ քարտը իսկապես այս հաճախորդինն է
      const r = await bankCall('getBindings.do', { clientId: clientIdOf(email), language: 'hy' });
      if (!(r.bindings || []).some((x) => String(x.bindingId) === id)) return send(res, 404, { error: 'Քարտը չգտնվեց' });
      await bankCall('unBindCard.do', { bindingId: id });
      return send(res, 200, { ok: true });
    } catch (e) { console.error('unBind error', e.message); return send(res, 502, { error: 'Չհաջողվեց հեռացնել քարտը' }); }
  }
  if (p === '/api/signout' && req.method === 'POST') {
    const tok = (req.headers.authorization || '').slice(7);
    const ss = readJson(SESSIONS_FILE, {}); delete ss[tok]; writeJson(SESSIONS_FILE, ss);
    return send(res, 200, { ok: true });
  }
  return send(res, 404, { error: 'Not found' });
}


// ===== Վաճառողի էջ (/seller) =====
// Վաճառողը սովորական հաշիվ է՝ users.json-ում u.seller = { shop, phone, status: pending|approved|blocked }։
// Նոր վաճառողը սպասում է ադմինի հաստատմանը (կամ SELLER_AUTO_APPROVE=1)։
// Լռելյայն՝ դիմումները հաստատվում են ավտոմատ (թեստային ռեժիմ)։ Ձեռքով հաստատման համար՝ SELLER_AUTO_APPROVE=0
const SELLER_AUTO = process.env.SELLER_AUTO_APPROVE !== '0';
// Գործարկման պահին հաստատում է արդեն սպասող դիմումները (արգելափակվածներին չի դիպչում)
if (SELLER_AUTO) {
  try {
    const us = readJson(USERS_FILE, {}); let n = 0;
    for (const u of Object.values(us)) if (u.seller && u.seller.status === 'pending') { u.seller.status = 'approved'; n++; }
    if (n) { writeJson(USERS_FILE, us); console.log('Ավտոմատ հաստատվեց վաճառողների դիմումներ՝ ' + n); }
  } catch (e) { console.error(e); }
}
const cleanTxt = (t, n) => String(t == null ? '' : t).replace(/<[^>]*>/g, '').replace(/[<>"'`\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);
// Նկարի հասցեն բերում է ճիշտ տեսքի՝ ընդունում է `images/2.jpg`, `/images/2.jpg`,
// `localhost:3000/images/2.jpg`, `http://localhost:3000/images/2.jpg` (կայքի սեփական նկարներ, ֆայլը պետք է գոյություն ունենա)
// և արտաքին `https://...` հղումներ։ Հիմնականում հեռացնում է բացատները, #, ? մասերը։
function normalizeImage(raw, host) {
  let v = String(raw || '').trim().replace(/^["'<]+|["'>]+$/g, '');
  if (!v) return { image: '' };
  if (/\s/.test(v)) return { err: 'Նկարի հասցեն սխալ է՝ բացատներ կան' };
  let local = null;
  const m = v.match(/^(?:https?:\/\/)?([^\/?#]+)(\/[^?#]*)?/i);
  const isHostLike = m && /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(m[1]) || (m && host && m[1].toLowerCase() === String(host).toLowerCase());
  if (/^(images\/|\/images\/)/i.test(v)) local = v.replace(/[?#].*$/, '').replace(/^\//, '');
  else if (isHostLike) local = String(m[2] || '').replace(/^\//, '');
  if (local !== null) {
    try { local = decodeURIComponent(local); } catch (e) { return { err: 'Նկարի հասցեն սխալ է' }; }
    if (!/^images\/(sellers\/)?[\w.-]+\.(jpe?g|png|webp|svg)$/i.test(local) || local.includes('..'))
      return { err: 'Նկարի հասցեն սխալ է. օրինակ՝ images/2.jpg' };
    if (!fs.existsSync(imageFile(local))) return { err: 'Այդ նկարը չի գտնվել սերվերում՝ ' + local };
    return { image: local };
  }
  if (/^https:\/\/[^"'<>]{4,290}$/i.test(v)) return { image: v.replace(/#.*$/, '') };
  if (/^http:\/\//i.test(v)) return { err: 'Արտաքին հղումը պետք է սկսվի https://-ով' };
  return { err: 'Նկարի հասցեն սխալ է. օրինակ՝ images/2.jpg կամ https://...' };
}
function sellerProductFrom(b, sellerId, shop, host) {
  const name = cleanTxt(b.name, 80) || cleanTxt(b.nameRu, 80) || cleanTxt(b.nameEn, 80);
  const category = cleanTxt(b.category, 30) || cleanTxt(b.categoryRu, 30) || cleanTxt(b.categoryEn, 30);
  const price = Math.round(+b.price), oldPrice = b.oldPrice === '' || b.oldPrice == null ? 0 : Math.round(+b.oldPrice);
  if (name.length < 2) return { err: 'Գրիր ապրանքի անունը' };
  if (category.length < 2) return { err: 'Գրիր կատեգորիան' };
  if (!(price >= 1 && price <= 10000000)) return { err: 'Գինը սխալ է' };
  if (oldPrice && !(oldPrice > price && oldPrice <= 10000000)) return { err: 'Հին գինը պետք է մեծ լինի նոր գնից' };
  const description = cleanTxt(b.description, 1000);
  const nameRu = cleanTxt(b.nameRu, 80), nameEn = cleanTxt(b.nameEn, 80);
  const categoryRu = cleanTxt(b.categoryRu, 30), categoryEn = cleanTxt(b.categoryEn, 30);
  const descriptionRu = cleanTxt(b.descriptionRu, 1000), descriptionEn = cleanTxt(b.descriptionEn, 1000);   // ընտրովի՝ դատարկ = ցույց է տրվում հայերենը
  let stock;   // դատարկ = անսահմանափակ
  if (b.stock !== '' && b.stock != null) { stock = Math.floor(+b.stock); if (!(stock >= 0 && stock <= 100000)) return { err: 'Քանակը սխալ է (0–100000)' }; }
  const im = normalizeImage(b.image, host);
  if (im.err) return { err: im.err };
  const image = im.image;
  const o = { name, nameRu, nameEn, category, categoryRu, categoryEn, price, image: image || 'images/1.svg', bg: '#e8f0fa', active: b.active !== false, sellerId, shop };
  if (oldPrice) o.oldPrice = oldPrice;
  if (description) o.description = description;
  o.descriptionRu = descriptionRu; o.descriptionEn = descriptionEn;
  if (stock !== undefined) o.stock = stock;
  return { o };
}
// ===== Պատվերի փուլերը (հաճախորդը տեսնում է՝ ապրանքը ուր է հասել) =====
const STAGES = ['new', 'processing', 'shipped', 'delivered'];
function itemStage(o, sellerId) {
  const s = sellerId && o.itemStage && o.itemStage[sellerId];
  if (s) return s;
  if (sellerId && o.sellerDone && o.sellerDone[sellerId]) return { stage: 'shipped' };
  if (o.stage) return { stage: o.stage, note: o.note || '', at: o.stageAt };
  if (o.status === 'done') return { stage: 'delivered' };
  return { stage: 'new' };
}
function stageInput(b) {
  const stage = String(b.stage || '');
  if (!STAGES.includes(stage)) return null;
  return { stage, note: cleanTxt(b.note, 200), at: new Date().toISOString() };
}
function myOrders(req, res) {
  const email = sessionEmail(req);
  if (!email) return send(res, 401, { error: 'Մուտք գործիր' });
  const prods = allProducts();
  const out = readOrders().filter((o) => o.status !== 'cancelled' && String(o.email || '').toLowerCase() === email).reverse().map((o) => {
    const awaiting = o.status === 'awaiting_payment';
    return { id: o.id, createdAt: o.createdAt, address: o.address, total: o.total, awaiting,
      payment: { method: (o.payment && o.payment.method) || 'cod', status: (o.payment && o.payment.status) || '', demo: !!(o.payment && o.payment.demo) },
      items: o.items.map((i) => {
        const st = itemStage(o, i.sellerId), pr = prods.find((x) => x.id === i.id) || {};
        return { name: i.name, ...nm3(pr), qty: i.qty, price: i.price, shop: pr.shop || '', image: pr.image || 'images/1.svg', stock: typeof pr.stock === 'number' ? pr.stock : null, stage: awaiting ? 'awaiting' : st.stage, note: st.note || '', at: st.at || '' };
      }) };
  });
  if (!out.length && process.env.DEMO_ORDERS !== '0') return send(res, 200, demoOrders(prods));
  return send(res, 200, out);
}
// Օրինակելի պատվերներ (չեն պահվում, երևում են միայն երբ հաճախորդը իրական պատվեր չունի). անջատելու համար՝ DEMO_ORDERS=0
function demoOrders(prods) {
  const act = prods.filter((p) => p.active !== false); if (!act.length) return [];
  const ago = (h) => new Date(Date.now() - h * 3600e3).toISOString();
  const it = (n, qty, stage, note, h) => { const p = act[n % act.length]; return { name: p.name, ...nm3(p), qty, price: p.price, shop: p.shop || '', image: p.image || 'images/1.svg', stock: typeof p.stock === 'number' ? p.stock : null, stage, note, at: ago(h) }; };
  const mk = (id, h, items, pay) => ({ id, demo: true, createdAt: ago(h), address: 'Երևան, Աբովյան 12, բն. 5', awaiting: false, payment: pay, items, total: items.reduce((t, i) => t + i.price * i.qty, 0) });
  return [
    mk(1003, 3, [it(0, 1, 'processing', 'Պատրաստվում է ուղարկման', 1)], { method: 'cod', status: 'on_delivery', demo: false }),
    mk(1002, 30, [it(1, 1, 'shipped', 'Ճանապարհին է, առաքիչը կզանգի ժամանումից առաջ', 6), it(2, 2, 'shipped', '', 6)], { method: 'card', status: 'paid', demo: true }),
    mk(1001, 150, [it(3, 1, 'delivered', 'Առաքվել է', 48)], { method: 'cod', status: 'on_delivery', demo: false }),
  ];
}
// Օրինակելի պատվերներ վաճառողի համար (չեն պահվում, երևում են միայն երբ վաճառողը իրական պատվեր չունի). անջատելու համար՝ SELLER_DEMO_ORDERS=0
const DEMO_SELLER_FILE = path.join(DATA_DIR, 'seller_demo.json');
function demoSellerOrders(myProds, me) {
  const act = myProds.filter((p) => p.active !== false); if (!act.length) return [];
  const ago = (h) => new Date(Date.now() - h * 3600e3).toISOString();
  const mk = (id, h, n, qty, stage, note, pay, name, phone) => { const p = act[n % act.length]; return { id, demo: true, createdAt: ago(h), name, phone, address: 'Երևան, Աբովյան 12, բն. 5',
    items: [{ id: p.id, name: p.name, ...nm3(p), price: p.price, qty }], total: p.price * qty, payment: pay, stage, note, done: ['shipped', 'delivered'].includes(stage) }; };
  const saved = (readJson(DEMO_SELLER_FILE, {})[me]) || {};
  return [
    mk(1003, 3, 0, 1, 'new', '', 'cod', 'Արամ Գրիգորյան', '+374 77 000 003'),
    mk(1002, 30, 1, 2, 'shipped', 'Ճանապարհին է', 'demo', 'Անի Սարգսյան', '+374 77 000 002'),
    mk(1001, 150, 2, 1, 'delivered', 'Առաքվել է', 'cod', 'Գոռ Հակոբյան', '+374 77 000 001'),
  ].map((o) => { const v = saved[o.id]; if (v) { o.stage = v.stage; o.note = v.note || ''; o.done = ['shipped', 'delivered'].includes(v.stage); } return o; });
}
async function sellerApi(req, res, url, p) {
  const email = sessionEmail(req);
  if (!email) return send(res, 401, { error: 'Մուտք գործիր' });
  const users = readJson(USERS_FILE, {});
  const u = users[email]; const me = clientIdOf(email);
  let b = {};
  if (req.method === 'POST' || req.method === 'DELETE') {
    try { b = JSON.parse((await readBody(req, p === '/api/seller/image' ? 600000 : 20000)) || '{}'); } catch (e) { return send(res, 400, { error: 'Սխալ տվյալներ' }); }
  }
  if (p === '/api/seller/me' && req.method === 'GET') return send(res, 200, { email, name: u.name, seller: u.seller || null });
  if (p === '/api/seller/apply' && req.method === 'POST') {
    if (u.seller) return send(res, 200, { seller: u.seller });
    const shop = cleanTxt(b.shop, 60); const phone = cleanTxt(b.phone, 30);
    if (shop.length < 2) return send(res, 400, { error: 'Գրիր խանութի անունը' });
    if (!/^[+\d][\d\s()\-]{5,}$/.test(phone)) return send(res, 400, { error: 'Հեռախոսահամարը սխալ է' });
    u.seller = { shop, phone, status: SELLER_AUTO ? 'approved' : 'pending', createdAt: new Date().toISOString() };
    writeJson(USERS_FILE, users);
    return send(res, 201, { seller: u.seller });
  }
  if (!u.seller) return send(res, 403, { error: 'Նախ դիմիր որպես վաճառող' });
  if (u.seller.status !== 'approved') return send(res, 403, { error: u.seller.status === 'blocked' ? 'Հաշիվը արգելափակված է' : 'Դիմումը դեռ չի հաստատվել' });
  const shop = u.seller.shop;
  // Կայքի ընթացիկ ապրանքները (առանց sellerId) կառավարում է HOUSE_SELLER_SHOP անունով խանութը (լռելյայն՝ Valeryk)
  const isHouse = String(shop).trim().toLowerCase() === String(process.env.HOUSE_SELLER_SHOP || 'Valeryk').trim().toLowerCase();
  const owns = (x) => x.sellerId === me || (isHouse && !x.sellerId);

  if (p === '/api/seller/products' && req.method === 'GET') return send(res, 200, allProducts().filter(owns));
  if (p === '/api/seller/products' && req.method === 'POST') {
    const r = sellerProductFrom(b, me, shop, req.headers.host); if (r.err) return send(res, 400, { error: r.err });
    const list = allProducts();
    if (!b.id && list.filter(owns).length >= 100) return send(res, 400, { error: 'Առավելագույնը 100 ապրանք' });
    if (b.id) {
      const i = list.findIndex((x) => x.id === +b.id && owns(x));   // խմբագրել կարելի է միայն սեփականը
      if (i < 0) return send(res, 404, { error: 'Ապրանքը չգտնվեց' });
      if (!list[i].sellerId) {   // կայքի ապրանք՝ պահում ենք մնացած դաշտերը (bg, offer…) և sellerId չենք դնում
        const n = { ...list[i], ...r.o }; delete n.sellerId; delete n.shop;
        if (!r.o.oldPrice) { delete n.oldPrice; delete n.offer; }
        if (!r.o.description) delete n.description;
        if (r.o.stock === undefined) delete n.stock;
        if (r.o.image === 'images/1.svg' && list[i].image) n.image = list[i].image;
        list[i] = n;
      } else list[i] = { id: list[i].id, code: list[i].code || nextCode(list), ...r.o };
      saveProducts(list);
      return send(res, 200, list[i]);
    }
    const prod = { id: Math.max(0, ...list.map((x) => x.id)) + 1, code: nextCode(list), ...r.o };
    list.push(prod); saveProducts(list);
    return send(res, 201, prod);
  }
  if (p === '/api/seller/products' && req.method === 'DELETE') {
    const list = allProducts();
    if (!list.some((x) => x.id === +b.id && owns(x))) return send(res, 404, { error: 'Ապրանքը չգտնվեց' });
    saveProducts(list.filter((x) => !(x.id === +b.id && owns(x))));
    return send(res, 200, { ok: true });
  }
  if (p === '/api/seller/image' && req.method === 'POST') {
    const m = String(b.data || '').match(/^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/);
    if (!m) return send(res, 400, { error: 'Միայն JPEG նկար' });
    const buf = Buffer.from(m[1], 'base64');
    if (buf.length < 200 || buf.length > 400000 || buf[0] !== 0xff || buf[1] !== 0xd8) return send(res, 400, { error: 'Նկարը սխալ է կամ շատ մեծ է (մինչև 400 ԿԲ)' });
    const dir = SELLER_IMG_DIR; fs.mkdirSync(dir, { recursive: true });
    const name = me.slice(2, 10) + '-' + crypto.randomBytes(6).toString('hex') + '.jpg';
    fs.writeFileSync(path.join(dir, name), buf);
    return send(res, 201, { path: 'images/sellers/' + name });
  }
  if (p === '/api/seller/orders' && req.method === 'GET') {
    expireUnpaid();
    const out = readOrders().filter((o) => isLive(o) && o.items.some((i) => i.sellerId === me)).reverse().map((o) => {
      const pl3 = allProducts();
      const items = o.items.filter((i) => i.sellerId === me).map((i) => ({ ...i, ...nm3(pl3.find((x) => x.id === i.id)) }));
      return { id: o.id, createdAt: o.createdAt, name: o.name, phone: o.phone, address: o.address, items, total: items.reduce((t, i) => t + i.price * i.qty, 0),
        payment: o.payment && o.payment.method === 'card' && o.payment.status === 'paid' && !o.payment.demo ? 'paid' : o.payment && o.payment.demo ? 'demo' : 'cod',
        stage: itemStage(o, me).stage, note: itemStage(o, me).note || '',
        done: ['shipped', 'delivered'].includes(itemStage(o, me).stage) };
    });
    if (!out.length && process.env.SELLER_DEMO_ORDERS !== '0') return send(res, 200, demoSellerOrders(allProducts().filter((x) => x.sellerId === me), me));
    return send(res, 200, out);
  }
  const stm = p.match(/^\/api\/seller\/orders\/(\d+)\/stage$/);
  if (stm && req.method === 'POST') {
    const st = stageInput(b); if (!st) return send(res, 400, { error: 'Սխալ փուլ' });
    const orders = readOrders(); const o = orders.find((x) => x.id === +stm[1] && isLive(x) && x.items.some((i) => i.sellerId === me));
    if (!o) {
      const hasReal = readOrders().some((x) => isLive(x) && x.items.some((i) => i.sellerId === me));
      if (!hasReal && [1001, 1002, 1003].includes(+stm[1]) && process.env.SELLER_DEMO_ORDERS !== '0') {
        const all = readJson(DEMO_SELLER_FILE, {}); all[me] = all[me] || {}; all[me][+stm[1]] = st; writeJson(DEMO_SELLER_FILE, all);
        return send(res, 200, st);
      }
      return send(res, 404, { error: 'Չգտնվեց' });
    }
    o.itemStage = o.itemStage || {}; o.itemStage[me] = st; writeOrders(orders);
    return send(res, 200, st);
  }
  const om = p.match(/^\/api\/seller\/orders\/(\d+)\/done$/);
  if (om && req.method === 'POST') {
    const orders = readOrders(); const o = orders.find((x) => x.id === +om[1] && isLive(x) && x.items.some((i) => i.sellerId === me));
    if (!o) return send(res, 404, { error: 'Չգտնվեց' });
    o.sellerDone = o.sellerDone || {}; o.sellerDone[me] = !o.sellerDone[me]; writeOrders(orders);
    return send(res, 200, { done: o.sellerDone[me] });
  }
  return send(res, 404, { error: 'Not found' });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  let p = url.pathname;
  try {
    if (req.method === 'GET' && STATIC[p]) {
      const [file, type] = STATIC[p];
      return send(res, 200, fs.readFileSync(path.join(__dirname, file)), type);
    }
    if (req.method === 'GET' && /^\/images\/(cards\/|sellers\/)?[\w.-]+\.(jpe?g|png|webp|svg)$/i.test(p)) {
      const f = imageFile(p.slice(1));
      if (!fs.existsSync(f)) return send(res, 404, 'Not found', 'text/plain; charset=utf-8');
      const ext = path.extname(f).slice(1).toLowerCase();
      const type = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : ext === 'svg' ? 'image/svg+xml' : 'image/jpeg';
      return send(res, 200, fs.readFileSync(f), type);
    }
    if (req.method === 'GET' && p === '/products.json') return send(res, 200, publicProducts());
    if ((p === '/api/rate' && req.method === 'POST') || (p === '/api/my-ratings' && req.method === 'GET')) return await ratingApi(req, res, p);
    if (p.startsWith('/api/seller/')) return await sellerApi(req, res, url, p);
    if (req.method === 'GET' && p === '/api/config') return send(res, 200, { cardPayments: CARD_ON || !!PAY_LINK || DEMO, cardBindings: BINDINGS_ON, demo: DEMO });
    if (DEMO && p.startsWith('/demo-bank/')) return await demoBankRoutes(req, res, url, p);
    if (req.method === 'GET' && p === '/payment/return') return await paymentReturn(url, res);
    if (req.method === 'POST' && p === '/api/orders') return await createOrder(req, res);
    if (req.method === 'GET' && p === '/api/my/orders') return myOrders(req, res);
    if (/^\/api\/(signup|signin|signout|me)/.test(p)) return await accountApi(req, res, p);

    if (p === '/warehouse' || p === '/courier' || p.startsWith('/api/warehouse/') || p.startsWith('/api/courier/')) {
      const role = (p === '/courier' || p.startsWith('/api/courier/')) ? 'courier' : 'warehouse';
      const cname = ROLE_COOKIE[role];
      if (p.startsWith('/api/courier/')) p = p.replace('/api/courier/', '/api/warehouse/');
      if (p === '/api/warehouse/login' && req.method === 'POST') {
        if (authLimited(req.socket.remoteAddress || '')) return send(res, 429, { error: 'Չափից շատ փորձ․ սպասիր մեկ րոպե' });
        const b = JSON.parse((await readBody(req)) || '{}');
        const email = String(b.email || '').trim().toLowerCase(); const u = whUsers()[email];
        const hash = u ? whHash(String(b.password || ''), u.salt) : whHash('x', 'y');
        if (!u || u.role !== role || !crypto.timingSafeEqual(Buffer.from(hash), Buffer.from(u.hash))) return send(res, 401, { error: 'Սխալ email կամ գաղտնաբառ' });
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Set-Cookie': `${cname}=${whCookie(email, role)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=43200` });
        return res.end('{"ok":true}');
      }
      if (p === '/api/warehouse/logout') { res.writeHead(200, { 'Content-Type': 'application/json', 'Set-Cookie': cname + '=; Path=/; Max-Age=0' }); return res.end('{"ok":true}'); }
      if (!roleEmail(req, role)) {
        if (p === '/warehouse' || p === '/courier') {
          let h = fs.readFileSync(path.join(__dirname, 'warehouse-login.html'), 'utf8');
          if (role === 'courier') h = h.replace('/api/warehouse/login', '/api/courier/login').replace('📦', '🚚').replace('data-i18n="wh_name">Պահեստ', 'data-i18n="co_name">Առաքիչ').replace('wh_loginTitle', 'co_loginTitle');
          return send(res, 200, Buffer.from(h), 'text/html; charset=utf-8');
        }
        return send(res, 401, { error: 'Մուտք գործիր' });
      }
      if (p === '/warehouse') return send(res, 200, fs.readFileSync(path.join(__dirname, 'warehouse.html')), 'text/html; charset=utf-8');
      if (p === '/courier') return send(res, 200, fs.readFileSync(path.join(__dirname, 'courier.html')), 'text/html; charset=utf-8');
      // առաքիչը՝ միայն պատվերների ցանկ և «առաքվեց»․ պահեստը՝ մնացածը
      const isDeliv = /^\/api\/warehouse\/orders\/\d+\/delivered$/.test(p);
      if (role === 'courier' && !(p === '/api/warehouse/orders' || isDeliv)) return send(res, 403, { error: 'Արգելված է' });
      if (role === 'warehouse' && isDeliv) return send(res, 403, { error: 'Արգելված է' });
      if (req.method === 'GET' && p === '/api/warehouse/orders') {
        expireUnpaid();
        const pl = allProducts();
        const out = readOrders().filter(isLive).reverse().map((o) => ({
          id: o.id, createdAt: o.createdAt, name: o.name, phone: o.phone, address: o.address,
          cod: !(o.payment && o.payment.method === 'card'), total: o.total,
          packed: !!o.packed, packedAt: o.packedAt || null, stage: itemStage(o).stage,
          shipped: ['shipped', 'delivered'].includes(itemStage(o).stage) || o.status === 'done',
          items: o.items.map((i) => { const pr = pl.find((x) => x.id === i.id) || {};
            return { id: i.id, code: pr.code || '', name: i.name, ...nm3(pr), qty: i.qty, image: pr.image || 'images/1.svg', shop: pr.shop || '', stock: typeof pr.stock === 'number' ? pr.stock : null }; }),
        }));
        if (!out.length && whDemoOn()) return send(res, 200, whDemoOrders(pl).reverse());
        return send(res, 200, out);
      }
      const wp = p.match(/^\/api\/warehouse\/orders\/(\d+)\/packed$/);
      if (req.method === 'POST' && wp) {
        const orders = readOrders(); const o = orders.find((x) => x.id === +wp[1] && isLive(x));
        if (!o && WH_DEMO_IDS.includes(+wp[1]) && whDemoOn()) {
          const st = readJson(WH_DEMO_FILE, whDemoDefault()); const cur = !(st[+wp[1]] && st[+wp[1]].packed);
          st[+wp[1]] = { ...st[+wp[1]], packed: cur, at: cur ? new Date().toISOString() : null, shipped: false };
          writeJson(WH_DEMO_FILE, st);
          return send(res, 200, { packed: cur });
        }
        if (!o) return send(res, 404, { error: 'Չգտնվեց' });
        o.packed = !o.packed; o.packedAt = o.packed ? new Date().toISOString() : null;
        if (o.packed && !o.stage && o.status !== 'done') { o.stage = 'processing'; o.stageAt = o.packedAt; o.note = o.note || ''; }
        if (!o.packed) { o.stage = o.stage === 'shipped' ? 'processing' : o.stage; }
        writeOrders(orders);
        return send(res, 200, { packed: o.packed });
      }
      const ws = p.match(/^\/api\/warehouse\/orders\/(\d+)\/shipped$/);
      if (req.method === 'POST' && ws) {
        const orders = readOrders(); const o = orders.find((x) => x.id === +ws[1] && isLive(x));
        if (!o && WH_DEMO_IDS.includes(+ws[1]) && whDemoOn()) {
          const st = readJson(WH_DEMO_FILE, whDemoDefault());
          const cur = !(st[+ws[1]] && st[+ws[1]].shipped);
          st[+ws[1]] = { ...st[+ws[1]], packed: true, shipped: cur, delivered: false, at: st[+ws[1]] && st[+ws[1]].at || new Date().toISOString() };
          writeJson(WH_DEMO_FILE, st);
          return send(res, 200, { shipped: cur });
        }
        if (!o) return send(res, 404, { error: 'Չգտնվեց' });
        if (!o.packed) return send(res, 400, { error: 'Նախ փաթեթավորիր' });
        const toShip = o.stage !== 'shipped';
        if (toShip) {
          o.stage = 'shipped'; o.stageAt = new Date().toISOString(); o.note = o.note || '';
        } else {
          o.stage = 'processing'; o.stageAt = new Date().toISOString();
        }
        writeOrders(orders);
        return send(res, 200, { shipped: toShip });
      }
      const wd = p.match(/^\/api\/warehouse\/orders\/(\d+)\/delivered$/);
      if (req.method === 'POST' && wd) {
        const orders = readOrders(); const o = orders.find((x) => x.id === +wd[1] && isLive(x));
        if (!o && WH_DEMO_IDS.includes(+wd[1]) && whDemoOn()) {
          const st = readJson(WH_DEMO_FILE, whDemoDefault());
          if (!(st[+wd[1]] && (st[+wd[1]].shipped || st[+wd[1]].delivered))) return send(res, 400, { error: 'Պատվերը դեռ ճանապարհին չէ' });
          const cur = !(st[+wd[1]] && st[+wd[1]].delivered);
          st[+wd[1]] = { ...st[+wd[1]], packed: true, shipped: true, delivered: cur, at: st[+wd[1]] && st[+wd[1]].at || new Date().toISOString() };
          writeJson(WH_DEMO_FILE, st);
          return send(res, 200, { delivered: cur });
        }
        if (!o) return send(res, 404, { error: 'Չգտնվեց' });
        if (o.stage !== 'shipped' && o.stage !== 'delivered') return send(res, 400, { error: 'Պատվերը դեռ ճանապարհին չէ' });
        const toDel = o.stage !== 'delivered';
        if (toDel) {
          o.stage = 'delivered'; o.stageAt = new Date().toISOString(); o.note = o.note || 'Առաքվել է';
          if (o.status !== 'done') o.status = 'done';
        } else {
          o.stage = 'shipped'; o.stageAt = new Date().toISOString();
        }
        writeOrders(orders);
        return send(res, 200, { delivered: toDel });
      }
      if (req.method === 'GET' && p === '/api/warehouse/products') {
        return send(res, 200, whApplyDemoStock(allProducts()).map((x) => ({ id: x.id, code: x.code || '', name: x.name, ...nm3(x), category: x.category || '', image: x.image || 'images/1.svg', shop: x.shop || '', demo: !!x.demo, stock: typeof x.stock === 'number' ? x.stock : null })));
      }
      const wsm = p.match(/^\/api\/warehouse\/products\/(\d+)\/stock$/);
      if (req.method === 'POST' && wsm) {
        const b = JSON.parse((await readBody(req)) || '{}'); const n = Math.floor(+b.stock);
        if (!(n >= 0 && n <= 100000)) return send(res, 400, { error: 'Քանակը սխալ է (0–100000)' });
        const pl = allProducts(); const pr = pl.find((x) => x.id === +wsm[1]);
        if (!pr) return send(res, 404, { error: 'Չգտնվեց' });
        if (whDemoOn()) { const st = readJson(WH_DEMO_FILE, whDemoDefault()); st.stock = { ...whDemoStockMap(pl), [pr.id]: n }; writeJson(WH_DEMO_FILE, st); return send(res, 200, { stock: n, demo: true }); }
        pr.stock = n; saveProducts(pl);
        return send(res, 200, { stock: n });
      }
      return send(res, 404, { error: 'Not found' });
    }
    if (p === '/admin' || p.startsWith('/api/admin/')) {
      if (!isAdmin(req)) {
        res.writeHead(401, { 'WWW-Authenticate': 'Basic realm="Tykozone admin"' });
        return res.end(ADMIN_PASSWORD ? 'Unauthorized' : 'Սահմանիր ADMIN_PASSWORD');
      }
      if (p === '/admin') return send(res, 200, fs.readFileSync(path.join(__dirname, 'admin.html')), 'text/html; charset=utf-8');
      if (p === '/api/admin/warehouse-workers') {
        if (req.method === 'GET') return send(res, 200, Object.entries(whUsers()).map(([email, u]) => ({ email, role: u.role || 'warehouse' })));
        if (req.method === 'POST') {
          const b = JSON.parse((await readBody(req)) || '{}'); const email = String(b.email || '').trim().toLowerCase(); const pw = String(b.password || '');
          const role = ROLES.includes(b.role) ? b.role : 'warehouse';
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return send(res, 400, { error: 'Սխալ email' });
          if (pw.length < 6) return send(res, 400, { error: 'Գաղտնաբառը առնվազն 6 նիշ' });
          const ex = whUsers()[email]; if (ex && ex.role !== role) return send(res, 400, { error: 'Այս email-ը արդեն օգտագործվում է մյուս դերում․ յուրաքանչյուր դերի email-ը տարբեր է' });
          whAdd(email, pw, role); return send(res, 200, { ok: true });
        }
        if (req.method === 'DELETE') {
          const b = JSON.parse((await readBody(req)) || '{}'); const u = whUsers(); const em = String(b.email || '').toLowerCase(); const r = u[em] && u[em].role;
          delete u[em];
          if (r && !Object.values(u).some((x) => x.role === r)) return send(res, 400, { error: 'Յուրաքանչյուր դերից պետք է մնա գոնե մեկ հաշիվ' });
          whSave(u); return send(res, 200, { ok: true });
        }
      }
      if (req.method === 'GET' && p === '/api/admin/orders') return send(res, 200, readOrders().reverse());
      if (req.method === 'GET' && p === '/api/admin/sellers') {
        const users = readJson(USERS_FILE, {});
        return send(res, 200, Object.entries(users).filter(([, u]) => u.seller).map(([email, u]) => ({ email, name: u.name, ...u.seller, products: allProducts().filter((x) => x.sellerId === clientIdOf(email)).length })));
      }
      const sm = p.match(/^\/api\/admin\/sellers\/(approved|blocked|pending)$/);
      if (req.method === 'POST' && sm) {
        const b = JSON.parse((await readBody(req)) || '{}');
        const users = readJson(USERS_FILE, {});
        const u = users[String(b.email || '').toLowerCase()];
        if (!u || !u.seller) return send(res, 404, { error: 'Չգտնվեց' });
        u.seller.status = sm[1]; writeJson(USERS_FILE, users);
        return send(res, 200, { ok: true });
      }
      const am = p.match(/^\/api\/admin\/orders\/(\d+)\/stage$/);
      if (req.method === 'POST' && am) {
        const b = JSON.parse((await readBody(req)) || '{}'); const st = stageInput(b);
        if (!st) return send(res, 400, { error: 'Սխալ փուլ' });
        const orders = readOrders(); const o = orders.find((x) => x.id === +am[1]);
        if (!o) return send(res, 404, { error: 'Չգտնվեց' });
        if (o.status === 'awaiting_payment' || o.status === 'cancelled') return send(res, 400, { error: 'Վճարումը դեռ չի կատարվել' });
        o.stage = st.stage; o.note = st.note; o.stageAt = st.at;
        writeOrders(orders);
        return send(res, 200, o);
      }
      const m = p.match(/^\/api\/admin\/orders\/(\d+)\/done$/);
      if (req.method === 'POST' && m) {
        const orders = readOrders();
        const o = orders.find((x) => x.id === +m[1]);
        if (!o) return send(res, 404, { error: 'Չգտնվեց' });
        if (o.status === 'awaiting_payment' || o.status === 'cancelled') return send(res, 400, { error: 'Վճարումը դեռ չի կատարվել' });
        o.status = o.status === 'done' ? 'new' : 'done';
        writeOrders(orders);
        return send(res, 200, o);
      }
    }
    send(res, 404, 'Not found', 'text/plain; charset=utf-8');
  } catch (e) {
    console.error(e);
    send(res, 500, { error: 'Սերվերի սխալ' });
  }
});

server.listen(PORT, () => console.log(`Tykozone՝ http://localhost:${PORT}  (admin՝ /admin · պահեստ՝ /warehouse · առաքիչ՝ /courier · վաճառող՝ /seller) · քարտային վճարում՝ ${CARD_ON ? 'միացված (իրական)' : DEMO ? 'ԹԵՍՏԱՅԻՆ ռեժիմ (իրական գումար չի գանձվում)' : 'անջատված'}`));

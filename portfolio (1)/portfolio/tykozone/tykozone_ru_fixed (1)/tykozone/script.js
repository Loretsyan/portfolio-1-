// ===== Ապրանքների ցուցակ. փոխիր այստեղ՝ քո ապրանքներով =====
// Ապրանքները բեռնվում են products.json-ից (խմբագրիր այդ ֆայլը)
let PRODUCTS = [];

// ===== Տարածքներ (Հայաստան, Երևան և նրա վարչական շրջանները) և արժույթներ =====
// Գները գրված են դրամով (AMD)։ RATE-ը՝ 1 միավոր արժույթը քանի դրամ է (մոտավոր, փոխիր ըստ կուրսի)
const CURRENCIES = {
  AMD: { symbol: '֏', rate: 1,   label: '֏ AMD', after: true },
  USD: { symbol: '$', rate: 390, label: '$ USD' },
  EUR: { symbol: '€', rate: 450, label: '€ EUR' },
  RUB: { symbol: '₽', rate: 4.8, label: '₽ RUB', after: true },
};
// level 0 = երկիր, 1 = քաղաք, 2 = վարչական շրջան
const LOCATIONS = [
  { name: 'Հայաստան',         level: 0 },
  { name: 'Երևան',            level: 1 },
  { header: 'Վարչական շրջաններ' },
  { name: 'Աջափնյակ',         level: 2 },
  { name: 'Ավան',             level: 2 },
  { name: 'Արաբկիր',          level: 2 },
  { name: 'Դավթաշեն',         level: 2 },
  { name: 'Էրեբունի',         level: 2 },
  { name: 'Կենտրոն',          level: 2 },
  { name: 'Մալաթիա-Սեբաստիա', level: 2 },
  { name: 'Նոր Նորք',         level: 2 },
  { name: 'Նորք-Մարաշ',       level: 2 },
  { name: 'Նուբարաշեն',       level: 2 },
  { name: 'Շենգավիթ',         level: 2 },
  { name: 'Քանաքեռ-Զեյթուն',  level: 2 },
];
const COUNTRIES = ['Armenia', 'Georgia', 'Russia', 'France', 'Germany', 'United States', 'Canada', 'Iran', 'Other country'];
const EN = { 'Հայաստան': 'Armenia', 'Երևան': 'Yerevan', 'Աջափնյակ': 'Ajapnyak', 'Ավան': 'Avan', 'Արաբկիր': 'Arabkir', 'Դավթաշեն': 'Davtashen', 'Էրեբունի': 'Erebuni', 'Կենտրոն': 'Kentron', 'Մալաթիա-Սեբաստիա': 'Malatia-Sebastia', 'Նոր Նորք': 'Nor Nork', 'Նորք-Մարաշ': 'Nork-Marash', 'Նուբարաշեն': 'Nubarashen', 'Շենգավիթ': 'Shengavit', 'Քանաքեռ-Զեյթուն': 'Kanaker-Zeytun' };
const enPath = (l) => (l.level === 2 ? I18N.tLoc('Երևան') + ', ' : '') + I18N.tLoc(l.name);   // ընթացիկ լեզվով
const locPath = enPath;
const locNames = (l) => ['hy', 'ru', 'en'].flatMap((g) => [I18N.tLocIn(l.name, g), (l.level === 2 ? I18N.tLocIn('Երևան', g) + ', ' : '') + I18N.tLocIn(l.name, g)]);

const CART_KEY = 'shop_cart_v1';
const PREFS_KEY = 'shop_prefs_v1';
const $ = (s) => document.querySelector(s);
// Եթե JPG-ն չկա՝ ավտոմատ բացվում է SVG տարբերակը, որպեսզի նկարը միշտ երևա
function imgFallback(img) {
  if (!img.dataset.tried) { img.dataset.tried = '1'; img.src = img.src.replace(/\.(jpe?g|png|webp)(\?.*)?$/i, '.svg'); const a = img.closest('a'); if (a) a.href = img.src; }
  else img.style.display = 'none';
}
let prefs = loadPrefs();   // { location: 0, currency: 'AMD', country: 'Armenia', custom: '' }

function money(amd) {
  const c = CURRENCIES[prefs.currency] || CURRENCIES.AMD;
  const v = amd / c.rate;
  const txt = v.toLocaleString('en-US', { maximumFractionDigits: c.rate === 1 ? 0 : 2, minimumFractionDigits: 0 }).replace(/,/g, ' ');
  return c.after ? txt + ' ' + c.symbol : c.symbol + txt;
}

function loadPrefs() {
  try { return Object.assign({ location: 0, currency: 'AMD', country: 'Armenia', custom: '' }, JSON.parse(localStorage.getItem(PREFS_KEY))); }
  catch (e) { return { location: 0, currency: 'AMD', country: 'Armenia', custom: '' }; }
}
function savePrefs() {
  try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch (e) {}
}

function renderPrefs() {
  $('#locList').innerHTML = LOCATIONS.filter((l) => !l.header).map((l) => `<option value="${enPath(l)}">`).join('');
  $('#locInput').value = prefs.custom || (prefs.location ? enPath(LOCATIONS[prefs.location]) : '');
  $('#locCountry').innerHTML = COUNTRIES.map((c) => `<option value="${c}">${I18N.tCountry(c)}</option>`).join('');
  $('#locCountry').value = prefs.country;
  $('#currency').innerHTML = Object.entries(CURRENCIES).map(([k, c]) => `<option value="${k}">${c.label}</option>`).join('');
  $('#currency').value = prefs.currency;
  let loc = LOCATIONS[prefs.location];
  if (!loc || loc.header) loc = LOCATIONS[0];
  if (!COUNTRIES.includes(prefs.country)) prefs.country = 'Armenia';
  const abroad = prefs.country !== 'Armenia';
  const name = abroad ? I18N.tCountry(prefs.country) : prefs.custom || locPath(loc);
  $('#locShort').textContent = abroad ? I18N.tCountry(prefs.country) : prefs.custom || I18N.tLoc(loc.name);
  $('#locBtn').title = name;
  $('#heroLoc').textContent = name;
  $('#footLoc').textContent = name;
}

let cart = load();          // { [productId]: quantity }
let category = 'Բոլորը';
let query = '';

function load() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch (e) { return {}; }
}
function save() {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {}
}

// ===== Կատալոգ =====
function renderFilters() {
  const cats = ['Բոլորը', ...new Set(PRODUCTS.map((p) => p.category))];
  $('#filters').innerHTML = cats
    .map((c) => `<button class="chip" type="button" aria-pressed="${c === category}" data-cat="${esc(c)}">${esc(c === 'Բոլորը' ? t('all') : I18N.tCat(c))}</button>`)
    .join('');
}

const hasStock = (p) => p && typeof p.stock === 'number';
const soldOut = (p) => hasStock(p) && p.stock <= 0;
function stockLabel(p) {
  if (!hasStock(p)) return '';
  if (p.stock <= 0) return `<p class="p-stock out">${t('soldOut')}</p>`;
  return `<p class="p-stock ${p.stock <= 5 ? 'low' : ''}">${t('leftQty', { n: p.stock })}</p>`;
}
let sellerFilter = '';
const sellerOf = (p) => p.shop || 'Tykozone';                       // խանութ (զտման բանալի)
const sellerLabel = (p) => (p.sellerName ? p.sellerName + (p.shop ? ` (${p.shop})` : '') : sellerOf(p));   // մարդու անուն
let myRatings = {};
function stars(avg, count) {
  if (!count) return '<span class="stars none">☆☆☆☆☆</span>';
  const full = Math.round(avg);
  return `<span class="stars" title="${avg} / 5"><span class="on">${'★'.repeat(full)}</span><span class="off">${'★'.repeat(5 - full)}</span> <small>${avg} (${count})</small></span>`;
}
async function loadMyRatings() { try { if (getToken()) myRatings = await api('/api/my-ratings', 'GET'); else myRatings = {}; } catch (e) { myRatings = {}; } }
function renderProducts() {
  const q = query.trim().toLowerCase();
  const list = PRODUCTS.filter(
    (p) => (category === 'Բոլորը' || p.category === category) && (p.name + ' ' + I18N.tName(p) + ' ' + (p.nameRu || '') + ' ' + (p.nameEn || '')).toLowerCase().includes(q) && (!sellerFilter || sellerOf(p) === sellerFilter)
  );
  const sb = $('#sellerBar');
  if (sb) { sb.hidden = !sellerFilter; sb.innerHTML = sellerFilter ? `${t('sellerColon')} <strong>${esc(sellerFilter)}</strong> <button type="button" class="link-btn" data-clear-seller>${t('showAll')}</button>` : ''; }
  $('#products').innerHTML = list
    .map(
      (p) => `
    <article class="product" data-open="${p.id}" tabindex="0" title="${esc(t('openProduct'))}">
      <div class="thumb" style="background:${p.bg || '#e8f0fa'}">
        <a href="/product?id=${p.id}" title="${esc(I18N.tName(p))}"><img src="${esc(p.image)}" alt="${esc(I18N.tName(p))}" loading="lazy" onerror="imgFallback(this)"></a>
      </div>
      <div class="p-body">
        <p class="p-cat">${esc(I18N.tCat(p.category))} · ${t('sellerColon')} ${esc(sellerLabel(p))}</p>
        <p class="p-stars">${stars(p.rating, p.ratingCount)}</p>
        <h3 class="p-name"><a class="p-link" href="/product?id=${p.id}">${esc(I18N.tName(p))}</a></h3>
        ${stockLabel(p)}
        ${I18N.tDesc(p) ? `<details class="p-desc"><summary>${t('details')}</summary><p>${esc(I18N.tDesc(p))}</p></details>` : ''}
        <div class="p-bottom">
          <span class="price">${money(p.price)}</span>
          <button class="add" type="button" data-add="${p.id}" ${soldOut(p) ? 'disabled' : ''}>${soldOut(p) ? t('soldOut') : t('addBtn')}</button>
        </div>
      </div>
    </article>`
    )
    .join('');
  $('#empty').hidden = list.length > 0;
  $('#empty').textContent = t('nothingFound');
}

// ===== Զամբյուղ =====
function renderCart() {
  const items = Object.entries(cart)
    .map(([id, qty]) => ({ p: PRODUCTS.find((x) => x.id === +id), qty }))
    .filter((i) => i.p);
  const count = items.reduce((s, i) => s + i.qty, 0);
  const total = items.reduce((s, i) => s + i.qty * i.p.price, 0);

  $('#cartCount').textContent = count;
  $('#cartTotal').textContent = money(total);
  $('#cartEmpty').hidden = items.length > 0;
  $('#clearCart').hidden = items.length === 0;
  $('#orderForm').hidden = items.length === 0;
  if (items.length) prefillOrderForm();

  $('#cartList').innerHTML = items
    .map(
      ({ p, qty }) => `
    <li class="cart-item">
      <img class="em" src="${esc(p.image)}" alt="" width="44" height="44" loading="lazy" onerror="imgFallback(this)">
      <div><strong>${esc(I18N.tName(p))}</strong><br><small>${money(p.price)} × ${qty}</small></div>
      <div class="qty">
        <button type="button" data-dec="${p.id}" aria-label="${t('decrease')}">−</button>
        <span>${qty}</span>
        <button type="button" data-inc="${p.id}" aria-label="${t('increase')}">+</button>
      </div>
    </li>`
    )
    .join('');
}

function change(id, delta) {
  const p = PRODUCTS.find((x) => x.id === +id);
  let ok = true;
  if (delta > 0 && hasStock(p) && (cart[id] || 0) + delta > p.stock) {
    toast(p.stock > 0 ? t('onlyLeft', { n: p.stock }) : t('soldOut'));
    delta = Math.max(0, Math.min(delta, p.stock - (cart[id] || 0)));
    ok = false;
  }
  cart[id] = (cart[id] || 0) + delta;
  if (cart[id] <= 0) delete cart[id];
  save();
  renderCart();
  return ok;
}

function openCart(open) {
  $('#drawer').classList.toggle('open', open);
  $('#drawer').setAttribute('aria-hidden', String(!open));
  $('#overlay').hidden = !open;
  if (open && typeof prefillOrderForm === 'function') prefillOrderForm();
}

let toastTimer;
function toast(msg, ms = 2200) {
  const t = $('#toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (t.hidden = true), ms);
}

// ===== Իրադարձություններ =====
$('#filters').addEventListener('click', (e) => {
  const b = e.target.closest('[data-cat]');
  if (!b) return;
  category = b.dataset.cat;
  renderFilters();
  renderProducts();
});
$('#search').addEventListener('input', (e) => { query = e.target.value; renderProducts(); });

$('#products').addEventListener('click', (e) => {
  const b = e.target.closest('[data-add]');
  if (b) {
    if (!requireAuth(+b.dataset.add)) return;
    if (change(+b.dataset.add, 1)) toast(t('addedToCart'));
    return;
  }
  if (e.target.closest('details')) return;
  const card = e.target.closest('[data-open]');
  if (card && !e.target.closest('a')) location.href = '/product?id=' + card.dataset.open;
});
$('#products').addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' || e.target.closest('button,details,a')) return;
  const card = e.target.closest('[data-open]');
  if (card) location.href = '/product?id=' + card.dataset.open;
});
$('#sellerBar').addEventListener('click', (e) => {
  if (e.target.closest('[data-clear-seller]')) { sellerFilter = ''; history.replaceState(null, '', '/'); renderProducts(); }
});



$('#cartList').addEventListener('click', (e) => {
  const inc = e.target.closest('[data-inc]');
  const dec = e.target.closest('[data-dec]');
  if (inc) change(+inc.dataset.inc, 1);
  if (dec) change(+dec.dataset.dec, -1);
});

$('#openCart').addEventListener('click', () => openCart(true));
$('#closeCart').addEventListener('click', () => openCart(false));
$('#overlay').addEventListener('click', () => openCart(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') openCart(false); });

$('#clearCart').addEventListener('click', () => { cart = {}; save(); renderCart(); });
// Մուտք գործած օգտատիրոջ տվյալները լրացվում են ավտոմատ
function prefillOrderForm() {
  const u = currentUser();
  const f = $('#orderForm');
  if (!u) return;
  if (!f.name.value) f.name.value = u.name || '';
  if (!f.phone.value) f.phone.value = u.phone || '';
  if (!f.address.value) f.address.value = prefs.custom || ((u.addresses || [])[0] || {}).text || '';
}
$('#orderForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = e.target;
  const btn = f.querySelector('button[type=submit]');
  const items = Object.entries(cart).map(([id, qty]) => ({ id: +id, qty }));
  if (!items.length) return;
  if (!requireAuth()) return;
  btn.disabled = true;
  btn.textContent = t('sending'); let redirecting = false;
  try {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + getToken() },
      body: JSON.stringify({
        name: f.name.value.trim(),
        phone: f.phone.value.trim(),
        address: f.address.value.trim(),
        payment: f.payment.value,
        bindingId: f.payment.value === 'card' ? ((f.querySelector('input[name=bindingId]:checked') || {}).value || '') : '',
        items,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.status === 401) { setSession(null); renderAccount(); requireAuth(); throw new Error(t('needLogin')); }
    if (!res.ok) throw new Error(data.error || t('errGeneric'));
    if (data.paymentUrl) {            // քարտ՝ Հաստատել պատվերը-ից անմիջապես անցնում ենք բանկի անվտանգ էջ (զամբյուղը մաքրվում է վճարումից հետո)
      btn.textContent = t('goPay'); redirecting = true;
      window.location.href = data.paymentUrl;
      return;
    }
    cart = {};
    save();
    f.reset();
    api('/api/me', 'GET').then((u) => { setSession(getToken(), u); renderAccount(); prefillOrderForm(); }).catch(() => {});
    renderCart();
    openCart(false);
    openPayModal({ id: data.id });
  } catch (err) {
    toast(err.message === 'Failed to fetch' ? t('connIssue') : err.message);
  } finally {
    if (!redirecting) { btn.disabled = false; btn.textContent = t('confirmOrder'); }
  }
});

// ===== Վճարման պատուհան (բացվում է «Հաստատել պատվերը»-ից հետո) =====
function openPayModal({ id, total, url }) {
  $('#payTitle').textContent = t('orderNo', { id });
  $('#payText').textContent = url ? t('payCreated') : t('payThanks');
  $('#payTotal').textContent = url && total ? t('payAmount', { sum: money(total) }) : '';
  $('#payTotal').hidden = !($('#payTotal').textContent);
  const go = $('#payGo');
  go.hidden = !url;
  go.onclick = () => { go.disabled = true; go.textContent = t('goPay'); window.location.href = url; };
  go.disabled = false; go.textContent = t('payGo');
  $('#payModal').hidden = false;
}
$('#payClose').addEventListener('click', () => { $('#payModal').hidden = true; });
$('#payModal').addEventListener('click', (e) => { if (e.target.id === 'payModal') $('#payModal').hidden = true; });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') $('#payModal').hidden = true; });

// ===== Տեղանքի modal (բացվում է էջը բացելիս) =====
function openLoc(open) {
  $('#locModal').hidden = !open;
  if (open) $('#locInput') && $('#locInput').focus();
}
function refresh() { savePrefs(); renderPrefs(); renderProducts(); renderCart(); }
$('#locBtn').addEventListener('click', () => openLoc(true));
$('#locClose').addEventListener('click', () => openLoc(false));
$('#locDone').addEventListener('click', () => openLoc(false));
$('#locModal').addEventListener('click', (e) => { if (e.target.id === 'locModal') openLoc(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') openLoc(false); });
// ===== Հաշիվ (պահվում է սերվերում, մտնել կարելի է ցանկացած սարքից) =====
const SESSION_KEY = 'shop_token_v2';
const USER_CACHE = 'shop_user_v2';
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const getToken = () => { try { return localStorage.getItem(SESSION_KEY); } catch (e) { return null; } };
function setSession(token, user) {
  try {
    if (token) { localStorage.setItem(SESSION_KEY, token); localStorage.setItem(USER_CACHE, JSON.stringify(user)); }
    else { localStorage.removeItem(SESSION_KEY); localStorage.removeItem(USER_CACHE); }
  } catch (e) {}
}
function currentUser() {
  try { return getToken() ? JSON.parse(localStorage.getItem(USER_CACHE)) : null; } catch (e) { return null; }
}
async function api(path, method, body) {
  const headers = { 'Content-Type': 'application/json' };
  if (getToken()) headers.Authorization = 'Bearer ' + getToken();
  const r = await fetch(path, { method, headers, body: body ? JSON.stringify(body) : undefined });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(data.error || 'Something went wrong'); e.status = r.status; throw e; }
  return data;
}

let authMode = 'in';
function setAuthMode(m) {
  authMode = m;
  const up = m === 'up';
  $('#tabIn').setAttribute('aria-selected', String(!up));
  $('#tabUp').setAttribute('aria-selected', String(up));
  $('#authName').hidden = !up;
  $('#authTitle').textContent = up ? t('createAccount') : t('signIn');
  $('#authSubmit').textContent = up ? t('createAccount') : t('signIn');
  $('#authForm').password.autocomplete = up ? 'new-password' : 'current-password';
  $('#authErr').textContent = '';
  $('#authOk').textContent = '';
}
let authFromHeader = false;
function openAuth(mode, fromHeader) {
  authFromHeader = !!fromHeader;
  openLoc(false);
  setAuthMode(mode);
  try { if (mode === 'in' && !$('#authForm').email.value) $('#authForm').email.value = localStorage.getItem('shop_last_email') || ''; } catch (e) {}
  $('#authModal').hidden = false;
  $('#authForm').email.focus();
}
function closeAuth(back) {
  $('#authModal').hidden = true;
  if (back && !authFromHeader && currentUser()) openLoc(true);
  authFromHeader = false;
  pendingAdd = null;
}

const GUEST_ADDR = 'shop_guest_addresses';
function guestAddrs() { try { return JSON.parse(localStorage.getItem(GUEST_ADDR)) || []; } catch (e) { return []; } }
function addrList() { const u = currentUser(); return u ? (u.addresses || []) : guestAddrs(); }

function renderAccount() {
  const u = currentUser();
  $('#accLabel').textContent = u ? (u.name || u.email).split(' ')[0] : t('signInShort');
  $('#addrBox').hidden = false;
  $('#acctRow').hidden = !u;
  if (u) $('#acctName').textContent = u.name || u.email;
  const list = addrList();
  $('#addrEmpty').hidden = list.length > 0;
  $('#addrList').innerHTML = list
    .map((a) => `<li><button type="button" class="addr-pick" data-pick="${a.id}">📍 ${esc(a.text)}</button><button type="button" class="addr-del" data-del="${a.id}" aria-label="${t('delAddr')}">🗑</button></li>`)
    .join('');
}
function saveUser(mutate) {
  const u = currentUser();
  if (!u) {                                   // հյուր՝ պահվում է միայն այս բրաուզերում
    const tmp = { addresses: guestAddrs() };
    mutate(tmp);
    try { localStorage.setItem(GUEST_ADDR, JSON.stringify(tmp.addresses)); } catch (e) {}
    renderAccount();
    return;
  }
  mutate(u);
  setSession(getToken(), u);
  renderAccount();
  api('/api/me/addresses', 'PUT', { addresses: u.addresses || [] }).catch(() => toast(t('saveFail')));
}

// Խանութը բաց է բոլորի համար, բայց գնելու համար պետք է մուտք գործած լինել
const LAST_EMAIL = 'shop_last_email';
function hasAccountHere() { try { return !!localStorage.getItem(LAST_EMAIL); } catch (e) { return false; } }
let pendingAdd = null;   // մուտքից հետո ավտոմատ ավելացվող ապրանք
function requireAuth(productId) {
  if (currentUser()) return true;
  pendingAdd = productId || null;
  openCart(false);
  openAuth(hasAccountHere() ? 'in' : 'up', true);
  toast(t('mustSignToBuy'), 3500);
  return false;
}
function applyGate() { $('#authClose').hidden = false; }

$('#accBtn').addEventListener('click', () => { if (currentUser()) openLoc(true); else openAuth('in', true); });
$('#tabIn').addEventListener('click', () => setAuthMode('in'));
$('#tabUp').addEventListener('click', () => setAuthMode('up'));
$('#authClose').addEventListener('click', () => closeAuth(true));
$('#authModal').addEventListener('click', (e) => { if (e.target.id === 'authModal') closeAuth(true); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAuth(false); });

$('#authForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = e.target;
  const email = f.email.value.trim().toLowerCase();
  const pw = f.password.value;
  const name = f.name.value.trim();
  const err = $('#authErr');
  err.textContent = '';
  $('#authOk').textContent = '';
  if (!/^\S+@\S+\.\S+$/.test(email)) { err.textContent = t('badEmail'); return; }
  if (pw.length < 6) { err.textContent = t('shortPw'); return; }
  const btn = $('#authSubmit');
  btn.disabled = true;
  try {
    if (authMode === 'up') await api('/api/signup', 'POST', { name, email, password: pw });   // գրանցվելուց հետո ավտոմատ մտնում ենք՝ առանց նորից մուտք անելու
    const r = await api('/api/signin', 'POST', { email, password: pw });

    setSession(r.token, r.user);
    try { localStorage.setItem('shop_last_email', email); } catch (e) {}
  } catch (x) {
    err.textContent = x.message;
    return;
  } finally {
    btn.disabled = false;
  }
  f.reset();
  renderAccount();
  prefillOrderForm();
  const add = pendingAdd;
  closeAuth(true);
  if (add) { change(add, 1); toast(t('signedInAdded')); }
  else toast(authMode === 'up' ? t('accCreated') : t('signedIn'));
});

$('#signOut').addEventListener('click', () => {
  api('/api/signout', 'POST').catch(() => {});
  setSession(null);
  renderAccount();
  openLoc(false);
  $('#orderForm').hidden = true;
  renderCart();
  toast(t('signedOutMsg'));
});

function addAddress() {
  const v = $('#addrInput').value.trim();
  if (!v) return;
  saveUser((u) => { (u.addresses = u.addresses || []).push({ id: Date.now().toString(36), text: v }); });
  $('#addrInput').value = '';
}
$('#addrAdd').addEventListener('click', addAddress);
$('#addrInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') addAddress(); });
$('#addrList').addEventListener('click', (e) => {
  const del = e.target.closest('[data-del]');
  const pick = e.target.closest('[data-pick]');
  if (del) saveUser((x) => { x.addresses = x.addresses.filter((a) => a.id !== del.dataset.del); });
  if (pick) {
    const a = addrList().find((x) => x.id === pick.dataset.pick);
    if (!a) return;
    prefs.location = 0; prefs.country = 'Armenia'; prefs.custom = a.text;
    refresh();
    openLoc(false);
  }
});

function applyLoc() {
  const v = $('#locInput').value.trim();
  if (!v) return;
  const q = v.toLowerCase();
  const i = LOCATIONS.findIndex((l) => !l.header && locNames(l).some((n) => n.toLowerCase() === q));
  prefs.country = 'Armenia';
  if (i >= 0) { prefs.location = i; prefs.custom = ''; }
  else { prefs.location = 0; prefs.custom = v; }   // ազատ գրված քաղաք
  refresh();
  openLoc(false);
}
$('#locApply').addEventListener('click', applyLoc);
$('#locInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') applyLoc(); });
$('#locCountry').addEventListener('change', (e) => { prefs.country = e.target.value; refresh(); });
$('#currency').addEventListener('change', (e) => {
  prefs.currency = e.target.value;                        // արժույթը կարելի է առանձին փոխել
  savePrefs(); renderPrefs(); renderProducts(); renderCart();
});

$('#year').textContent = new Date().getFullYear();
renderPrefs();
renderFilters();
renderAccount();
applyGate();
// Եթե այլ էջում/ներդիրում մուտք են արել կամ դուրս եկել՝ անունը անմիջապես թարմացվում է
window.addEventListener('storage', (e) => { if (e.key === SESSION_KEY || e.key === USER_CACHE || e.key === null) { renderAccount(); prefillOrderForm(); } });
window.addEventListener('pageshow', () => renderAccount());
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') renderAccount(); });
if (getToken()) api('/api/me', 'GET').then((u) => { setSession(getToken(), u); renderAccount(); prefillOrderForm(); }).catch((x) => { if (x.status === 401) { setSession(null); renderAccount(); } });
fetch('/products.json')
  .then((r) => r.json())
  .then((list) => {
    PRODUCTS = list;
    I18N.learnCats(list);
    const q = new URLSearchParams(location.search);
    if (q.get('seller')) sellerFilter = q.get('seller');
    renderFilters(); renderProducts(); renderCart(); renderOffer();
    if (q.get('cart') === '1') { openCart(true); history.replaceState(null, '', '/'); }
    if (q.get('login') === '1' && !currentUser()) { openAuth(hasAccountHere() ? 'in' : 'up', true); history.replaceState(null, '', '/'); }
  })
  .catch(() => toast(t('loadFail')));
try {
  if (currentUser() && !localStorage.getItem('shop_seen_loc')) { localStorage.setItem('shop_seen_loc', '1'); openLoc(true); }
} catch (e) {}   // տեղանքի ընտրությունը ցույց է տրվում միայն առաջին այցելության ժամանակ

// ===== Քարտային վճարում =====
let CARD_BINDINGS = false, CARD_DEMO = false;
fetch('/api/config').then((r) => r.json()).then((c) => {
  CARD_BINDINGS = !!c.cardBindings; CARD_DEMO = !!c.demo;
  $('#cardOpt').hidden = !c.cardPayments;                      // եթե քարտային վճարում չկա՝ տարբերակը չենք ցույց տալիս
  if (!c.cardPayments) document.querySelector('#orderForm input[name=payment][value=cod]').checked = true;
  $('#demoNote').hidden = !CARD_DEMO;
  refreshCards();
  if (new URLSearchParams(location.search).get('card') === 'added') {   // նոր քարտը կցվեց՝ վերադարձ կայք
    history.replaceState(null, '', location.pathname);
    document.querySelector('#orderForm input[name=payment][value=card]').checked = true;
    toast(t('cardAdded'), 4000);
    $('#openCart').click();
  }
}).catch(() => {});

// Պահված քարտեր (IDBank). Նոր քարտը կցվում է բանկի էջում վճարելու ժամանակ։
async function refreshCards() {
  const box = $('#cardsBox'), list = $('#cardsList');
  const isCard = document.querySelector('#orderForm input[name=payment][value=card]').checked;
  box.hidden = !(isCard && getToken());
  if (box.hidden) return;
  let cards = [];
  if (CARD_BINDINGS) { try { cards = (await api('/api/me/cards', 'GET')).cards || []; } catch (e) {} }
  const brandOf = (c) => {
    const t = String(c.brand || '').toLowerCase(), n = String(c.number || '').replace(/\D/g, '');
    if (t.includes('visa') || n[0] === '4') return 'visa';
    if (t.includes('master') || t.includes('mc') || /^(5[1-5]|2[2-7])/.test(n)) return 'mastercard';
    if (t.includes('arca') || n.startsWith('9051')) return 'arca';
    return 'card';
  };
  const NAMES = { visa: 'Visa', mastercard: 'Mastercard', arca: 'ArCa', card: t('card') };
  const fmtExp = (e) => { const d = String(e || '').replace(/\D/g, ''); return d.length === 6 ? d.slice(4) + '/' + d.slice(2, 4) : String(e || ''); };
  const fmtNum = (n) => { const d = String(n || ''); return d.length > 8 ? d.slice(0, 4) + '-········' + d.slice(-4) : d; };
  list.className = 'card-grid';
  list.innerHTML = cards.map((c, i) => { const br = brandOf(c); return `<label class="card-tile"><input type="radio" name="bindingId" value="${esc(c.id)}"${i === 0 ? ' checked' : ''}>` +
      `<div class="ct-title">${NAMES[br]} Card</div>` +
      (c.holder ? `<div class="ct-holder">${esc(c.holder)}</div>` : '') +
      `<div class="ct-row"><div><small>${t('cardNum')}</small><b>${esc(fmtNum(c.number))}</b></div><div><small>${t('validTo')}</small><b>${esc(fmtExp(c.expiry))}</b></div></div>` +
      `<img class="ct-logo" src="images/cards/${br}.svg" alt="${NAMES[br]}">` +
      `<button type="button" class="card-del" data-unbind="${esc(c.id)}" aria-label="${t('removeCard')}">✕</button></label>`; }).join('') +
    (CARD_DEMO
      ? `<button type="button" class="card-tile card-add" data-addcard><img class="card-add-img" src="images/cards/idbank-card.png" alt="IDBank"><span class="card-num">${t('newCard')}<small>${t('newCardHint')}</small></span></button>` +
        `<label class="card-tile card-add card-once"><input type="radio" name="bindingId" value=""${cards.length ? '' : ' checked'}><span class="card-num">${t('enterAtPay')}<small>${t('noSave')}</small></span></label>`
      : `<label class="card-tile card-add"><input type="radio" name="bindingId" value=""${cards.length ? '' : ' checked'}>` +
        `<img class="card-add-img" src="images/cards/idbank-card.png" alt="IDBank"><span class="card-num">${t('newCard')}<small>${t('bindAtBank')}</small></span></label>`);
}
document.querySelectorAll('#orderForm input[name=payment]').forEach((r) => r.addEventListener('change', refreshCards));
$('#cardsList').addEventListener('click', async (e) => {
  const add = e.target.closest('[data-addcard]');
  if (add) {
    add.disabled = true;
    try { const r = await api('/api/me/cards', 'POST', {}); location.href = r.url; }
    catch (err) { add.disabled = false; toast(err.message); }
    return;
  }
  const b = e.target.closest('[data-unbind]');
  if (!b) return;
  e.preventDefault();
  if (!confirm(t('confirmRemove'))) return;
  try { await api('/api/me/cards', 'DELETE', { id: b.dataset.unbind }); toast(t('cardRemoved')); refreshCards(); }
  catch (err) { toast(err.message); }
});
$('#openCart').addEventListener('click', refreshCards);

(function handlePaymentReturn() {      // բանկից վերադառնալուց հետո
  const q = new URLSearchParams(location.search);
  const pay = q.get('pay');
  if (!pay) return;
  history.replaceState(null, '', location.pathname);
  if (pay === 'ok') {
    cart = {}; save(); renderCart();
    toast(t('payOkMsg', { o: q.get('o') }), 6000);
  } else {
    toast(t('payFailMsg'), 6000);
  }
})();


// ===== Գլխավոր բաններ (թերթվող) + Լավագույն առաջարկ =====
let heroIdx = 0, heroTimer;
function heroSlides() { return [...document.querySelectorAll('#slides .slide')].filter((s) => !s.hidden); }
function showSlide(i) {
  const list = heroSlides();
  if (!list.length) return;
  heroIdx = (i + list.length) % list.length;
  document.querySelectorAll('#slides .slide').forEach((s) => s.classList.remove('active'));
  list[heroIdx].classList.add('active');
  // Կետերը խմբավորված են՝ բոլոր լավագույն առաջարկները մեկ կետի տակ են
  const grp = (el) => (el.classList.contains('offer-slide') ? 1 : 0);
  const groups = [...new Set(list.map(grp))];
  const cur = grp(list[heroIdx]);
  $('#heroDots').innerHTML = groups
    .map((g, k) => `<button class="dot" type="button" data-dot="${list.findIndex((el) => grp(el) === g)}" aria-label="${t('slideN', { n: k + 1 })}" aria-current="${g === cur}"></button>`)
    .join('');
}
function heroAuto() {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => showSlide(heroIdx + 1), 6000);
}
function renderOffer() {
  const box = $('#slides');
  box.querySelectorAll('.offer-slide').forEach((n) => n.remove());
  const pct = (p) => (p.oldPrice - p.price) / p.oldPrice;
  const deals = PRODUCTS.filter((p) => p.oldPrice && p.oldPrice > p.price)
    .sort((a, b) => (b.offer ? 1 : 0) - (a.offer ? 1 : 0) || pct(b) - pct(a))
    .slice(0, 4);
  deals.forEach((p) => {
    const el = document.createElement('div');
    el.className = 'slide offer-slide';
    el.innerHTML = `
    <div class="slide-text">
      <span class="offer-tag">${t('bestOffer')}</span>
      <h1>${esc(I18N.tName(p))}</h1>
      <div class="offer-prices">
        <span class="offer-new">${money(p.price)}</span>
        <span class="offer-old">${money(p.oldPrice)}</span>
        <span class="offer-off">−${Math.round(pct(p) * 100)}%</span>
      </div>
      <button class="btn" type="button" data-add="${p.id}">${t('addToCart')}</button>
    </div>
    <div class="offer-img" style="background:${p.bg || '#e8f0fa'}"><img src="${p.image}" alt="${esc(I18N.tName(p))}" onerror="imgFallback(this)"></div>`;
    box.appendChild(el);
  });
  showSlide(heroIdx);
}
$('#heroPrev').addEventListener('click', () => { showSlide(heroIdx - 1); heroAuto(); });
$('#heroNext').addEventListener('click', () => { showSlide(heroIdx + 1); heroAuto(); });
$('#heroDots').addEventListener('click', (e) => {
  const d = e.target.closest('[data-dot]');
  if (d) { showSlide(+d.dataset.dot); heroAuto(); }
});
$('#slides').addEventListener('click', (e) => {
  const b = e.target.closest('[data-add]');
  if (!b) return;
  if (!requireAuth(+b.dataset.add)) return;
  if (change(+b.dataset.add, 1)) toast(t('addedToCart'));
});
document.querySelector('.hero').addEventListener('mouseenter', () => clearInterval(heroTimer));
document.querySelector('.hero').addEventListener('mouseleave', heroAuto);
showSlide(0);
heroAuto();


// ===== Լեզվի փոփոխություն. վերաչափում ենք ամեն դինամիկ բաժին =====
window.addEventListener('langchange', () => {
  renderPrefs(); renderFilters(); renderProducts(); renderCart(); renderAccount(); renderOffer();
  setAuthMode(authMode);
  refreshCards();
  if (!$('#payModal').hidden) $('#payClose').click();
});
// Սկզբնական թարգմանությունը (i18n.js-ը արդեն կիրառել է ստատիկ տեքստերը)
setAuthMode(authMode);

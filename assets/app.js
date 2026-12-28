/* NAQSH storefront */
const BOOT_T0 = (typeof performance !== 'undefined' ? performance.now() : 0);
const PHONE = '201021199543';
const WA = t => 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(t);
const SITE = 'https://sieftamer703-cell.github.io/naqsh-store/';

/* Christmas mode. The greeting line, the snow and the logo shine are all
   hidden in CSS unless <html> carries the class "xmas"; we add it only
   before the cutoff below, so the whole thing switches itself off after
   2027-01-07 23:59 Cairo with no new deploy. */
const XMAS_UNTIL = Date.parse('2027-01-07T23:59:00+02:00');
try{ if (Date.now() < XMAS_UNTIL) document.documentElement.classList.add('xmas') }catch(e){}

const I18N = {
 ar: {
  dir:'rtl', slogan:'نقش.. يحكي بيتك',
  strip1:'من المصنع على طول', strip2:'جملة وقطاعي', strip3:'أي مقاس وأي تصميم', strip4:'توصيل لكل المحافظات',
  xmasGreet:'كل سنة وأنتم بخير',
  nav1:'المجموعة', nav2:'تصميم خاص', nav3:'الجملة', nav4:'كيف تطلب',
  heroKicker:'مصنع نقش للتابلوهات',
  heroH1:'تابلوهات بتتحاك بإيدينا <em>وبتحكي بيتك</em>',
  heroP:'خط عربي، بروز ثلاثي الأبعاد، وورق ذهب. تصميمات جاهزة، وأي تصميم تحبه على المقاس اللي يناسب حيطك.',
  heroCta1:'تصفّح المجموعة', heroCta2:'اطلب تصميم خاص',
  searchPh:'دوّر بالكود أو النوع',
  colSmall:'المجموعة', colTitle:'تابلوهات من المصنع',
  colP:'كل قطعة لها كود خاص. اختار اللي يعجبك، ضيفه للسلة، وابعت الطلب على واتساب.',
  howSmall:'كيف تطلب', howTitle:'ثلاث خطوات',
  step1h:'اختار القطعة', step1p:'اتفرج على المجموعة، وضيف اللي يعجبك للسلة. كل قطعة لها كود.',
  step2h:'ابعت الطلب على واتساب', step2p:'اكتب اسمك ورقمك، والسلة بتتحول لرسالة جاهزة فيها أكواد القطع.',
  step3h:'ننفّذ ونوصّل', step3p:'نأكد معاك المقاس والتفاصيل، ونبدأ التنفيذ، والتوصيل لكل المحافظات.',
  howPay:'الدفع: نص المبلغ مقدم، والباقي عند التوصيل. التنفيذ بياخد يومين.',
  customH:'عندك تصميم في دماغك؟',
  customP:'ابعتلنا الصورة أو الآية أو اللوحة اللي بتحبها، وإحنا ننفّذها بالمقاس اللي يناسب حيطك — خط عربي، بروز، أو مذهّب.',
  customBtn:'اطلب تصميم خاص',
  wholeH:'عندك محل ديكور؟ بنجهزلك الجملة',
  wholeP:'إحنا المصنع، يعني من غير وسيط. بننفّذ تصميماتك بأي كمية ومقاس.',
  wholeL1:'أسعار جملة للمحلات وشركات الديكور والمقاولين',
  wholeL2:'تنفيذ تصميمات خاصة بعلامتك', wholeL3:'تجهيز طلبات كبيرة في وقت قصير',
  wholeBtn:'كلّمنا بخصوص الجملة',
  footAbout:'مصنع تابلوهات — خط عربي، بروز، ومذهّب. جملة وقطاعي.',
  footContact:'اطلب أو استفسر', footFollow:'تابعنا', footPay:'الدفع', footQr:'امسح الكود',
  copy:'© نقش — كل الحقوق محفوظة', copy2:'مصنع تابلوهات · القاهرة · مصر', wa:'واتساب',
  tabHome:'الرئيسية', tabShop:'المجموعة', tabCart:'السلة', tabWa:'واتساب',
  sizeTitle:'المقاس', sizeCustom:'مقاس تاني', sizeCustomPh:'اكتب المقاس (مثال 80×120)',
  sizeNote:'كل التصاميم بكل المقاسات. اختار من القائمة أو اكتب مقاسك.',
  qtyLabel:'الكمية', orderNow:'اطلب على واتساب', share:'مشاركة', back:'رجوع',
  pvCode:'كود', linkCopied:'تم نسخ لينك القطعة',
  pvNote:'تابلوه نقش — خط عربي، بروز ثلاثي الأبعاد، وورق ذهب. من المصنع على طول.',
  waOrder:'مرحبا نقش، عايز أطلب التابلوه', sizeWord:'مقاس', qtyWord:'الكمية',
  pieceName:c => 'تابلوه ' + c, cardSub:'تابلوه نقش · من المصنع',
  cartTitle:'سلة الطلب', cartEmpty:'السلة فاضية. اختار قطعة من المجموعة وارجع هنا.',
  items:'قطعة', remove:'شيل', addToCart:'ضيف للسلة', view:'التفاصيل', askWa:'اسأل على واتساب',
  note:'كل التصاميم متاحة بكل المقاسات — ولو عندك مقاس مخصوص اطلبه في الملاحظات.',
  all:'الكل', results:n=>`${n} قطعة`,
  cats:{calligraphy:'خط عربي',relief:'بروز',floral:'ورود وذهب',scenes:'مناظر وبورتريه',canvas:'كانفس مشدود',gold:'بإطار ذهبي',islamic:'إسلامي',light:'كانفس مضئ'},
  orderTitle:'بيانات الطلب', fName:'الاسم', fPhone:'رقم الموبايل', fGov:'المحافظة',
  fAddr:'العنوان بالتفصيل', fNotes:'ملاحظات (المقاس، التصميم، أي حاجة)', fNotesPh:'اختياري',
  chooseGov:'اختار المحافظة', submit:'ابعت الطلب على واتساب',
  hint:'الطلب بيتبعت على واتساب، وإحنا نأكد المقاس والسعر معاك هناك.',
  errName:'اكتب اسمك', errPhone:'رقم موبايل مصري صحيح (01xxxxxxxxx)', errGov:'اختار المحافظة', errAddr:'اكتب العنوان',
  orderIntro:'طلب جديد من موقع نقش:', orderName:'الاسم', orderPhone:'الموبايل',
  orderGov:'المحافظة', orderAddr:'العنوان', orderNotes:'ملاحظات', orderFrom:'من الموقع:',
  waAsk:'مرحبا نقش، عايز أستفسر عن التابلوه NQ-',
  waCustom:'مرحبا نقش، عايز أعمل تابلوه بتصميمي الخاص',
  waWhole:'مرحبا نقش، عايز أعرف تفاصيل الجملة',
  waHello:'مرحبا نقش، عايز أستفسر عن التابلوهات',
  heroMeta2:'جملة وقطاعي · من المصنع على طول',
  metaFactory:'من المصنع على طول — من غير وسيط', metaSizes:'كل التصاميم متاحة بكل المقاسات', metaShip:'توصيل لكل المحافظات'
 },
 en: {
  dir:'ltr', slogan:'Naqsh · it speaks your home',
  strip1:'Straight from the workshop', strip2:'Wholesale & retail', strip3:'Any size, any design', strip4:'Delivery across Egypt',
  xmasGreet:"Season's Greetings",
  nav1:'Collection', nav2:'Custom', nav3:'Wholesale', nav4:'How to order',
  heroKicker:'NAQSH tableau workshop',
  heroH1:'Handmade tableaux that <em>speak your home</em>',
  heroP:'Arabic calligraphy, three-dimensional relief and gold leaf. Ready designs, or any design you love in the size your wall needs.',
  heroCta1:'Browse the collection', heroCta2:'Request a custom piece',
  searchPh:'Search by code or type',
  colSmall:'The collection', colTitle:'Tableaux from the workshop',
  colP:'Every piece has its own code. Pick what you like, add it to the cart, and send the order on WhatsApp.',
  howSmall:'How to order', howTitle:'Three steps',
  step1h:'Pick your piece', step1p:'Browse the collection and add what you like to the cart. Each piece has a code.',
  step2h:'Send it on WhatsApp', step2p:'Add your name and number, and the cart becomes a ready message with every code.',
  step3h:'We make and deliver', step3p:'We confirm the size and details, start production, and deliver anywhere in Egypt.',
  howPay:'Payment: half up front, the rest on delivery. Production takes two days.',
  customH:'Have a design in mind?',
  customP:'Send us the image, the verse or the artwork you love and we will make it in the size your wall needs — calligraphy, relief or gold leaf.',
  customBtn:'Request a custom piece',
  wholeH:'Own a décor shop? We supply wholesale',
  wholeP:'We are the workshop, so there is no middleman. Any quantity, any size, your designs.',
  wholeL1:'Wholesale pricing for shops, décor companies and contractors',
  wholeL2:'Production of designs under your own brand', wholeL3:'Large orders turned around quickly',
  wholeBtn:'Talk to us about wholesale',
  footAbout:'A tableau workshop — calligraphy, relief and gold leaf. Wholesale and retail.',
  footContact:'Order or ask', footFollow:'Follow us', footPay:'Payment', footQr:'Scan the code',
  copy:'© NAQSH — all rights reserved', copy2:'Tableau workshop · Cairo · Egypt', wa:'WhatsApp',
  tabHome:'Home', tabShop:'Collection', tabCart:'Cart', tabWa:'WhatsApp',
  sizeTitle:'Size', sizeCustom:'Other size', sizeCustomPh:'Your size (e.g. 80×120)',
  sizeNote:'Every design comes in every size. Pick one from the list or write your own.',
  qtyLabel:'Quantity', orderNow:'Order on WhatsApp', share:'Share', back:'Back',
  pvCode:'Code', linkCopied:'Link copied',
  pvNote:'A Naqsh tableau — Arabic calligraphy, three-dimensional relief and gold leaf. Straight from the workshop.',
  waOrder:'Hello NAQSH, I would like to order tableau', sizeWord:'size', qtyWord:'qty',
  pieceName:c => c + ' tableau', cardSub:'Naqsh tableau · from the workshop',
  cartTitle:'Your order', cartEmpty:'Your cart is empty. Pick a piece from the collection and come back.',
  items:'pcs', remove:'Remove', addToCart:'Add to cart', view:'Details', askWa:'Ask on WhatsApp',
  note:'Every design is available in every size — if you need a specific size, add it in the notes.',
  all:'All', results:n=>`${n} pieces`,
  cats:{calligraphy:'Calligraphy',relief:'Relief',floral:'Florals & gold',scenes:'Scenes & portraits',canvas:'Canvas on stretcher',gold:'Gold frame',islamic:'Islamic',light:'LED canvas'},
  orderTitle:'Order details', fName:'Name', fPhone:'Mobile number', fGov:'Governorate',
  fAddr:'Full address', fNotes:'Notes (size, design, anything)', fNotesPh:'Optional',
  chooseGov:'Choose governorate', submit:'Send the order on WhatsApp',
  hint:'The order goes to WhatsApp; we confirm the size and price with you there.',
  errName:'Please enter your name', errPhone:'A valid Egyptian mobile (01xxxxxxxxx)', errGov:'Choose your governorate', errAddr:'Please enter your address',
  orderIntro:'New order from the NAQSH site:', orderName:'Name', orderPhone:'Mobile',
  orderGov:'Governorate', orderAddr:'Address', orderNotes:'Notes', orderFrom:'From the site:',
  waAsk:'Hello NAQSH, I would like to ask about tableau NQ-',
  waCustom:'Hello NAQSH, I would like a tableau made from my own design',
  waWhole:'Hello NAQSH, I would like wholesale details',
  waHello:'Hello NAQSH, I would like to ask about the tableaux',
  heroMeta2:'Wholesale & retail · straight from the workshop',
  metaFactory:'Straight from the workshop, no middleman', metaSizes:'Every design in every size', metaShip:'Delivery across Egypt'
 }
};

const GOVS = [
 ['القاهرة','Cairo'],['الجيزة','Giza'],['الإسكندرية','Alexandria'],['القليوبية','Qalyubia'],
 ['الشرقية','Sharqia'],['الدقهلية','Dakahlia'],['البحيرة','Beheira'],['المنوفية','Monufia'],
 ['الغربية','Gharbia'],['كفر الشيخ','Kafr El Sheikh'],['دمياط','Damietta'],['بورسعيد','Port Said'],
 ['الإسماعيلية','Ismailia'],['السويس','Suez'],['شمال سيناء','North Sinai'],['جنوب سيناء','South Sinai'],
 ['الفيوم','Fayoum'],['بني سويف','Beni Suef'],['المنيا','Minya'],['أسيوط','Asyut'],
 ['سوهاج','Sohag'],['قنا','Qena'],['الأقصر','Luxor'],['أسوان','Aswan'],
 ['البحر الأحمر','Red Sea'],['الوادي الجديد','New Valley'],['مطروح','Matruh']
];

const state = { lang:'ar', cat:'all', q:'', products:[], sizes:[], cats:null, cart:[], open:null, pv:null, pvDirect:false };

const T = k => (I18N[state.lang][k] ?? I18N.ar[k] ?? k);
const store = {
  get(k, d){ try{ return JSON.parse(localStorage.getItem(k)) ?? d }catch(e){ return d } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)) }catch(e){} }
};
const fmt = n => String(n);
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- rendering ---------- */
function catLabel(c){
  const map = state.cats || {};
  return map[c] || (T('cats') || {})[c] || c;
}
/* the categories come from the catalog itself, so new folders need no code change */
function catKeys(){
  const seen = [];
  state.products.forEach(p => { if(p.cat && seen.indexOf(p.cat) === -1) seen.push(p.cat) });
  return ['all'].concat(seen);
}

function renderChips(){
  const box = $('#chips'); if(!box) return;
  box.innerHTML = catKeys().map(k => {
    const label = k === 'all' ? T('all') : T('cats')[k];
    return `<button type="button" class="chip" data-cat="${k}" aria-pressed="${state.cat===k}">${esc(label)}</button>`;
  }).join('');
  box.querySelectorAll('.chip').forEach(b => b.addEventListener('click', () => {
    state.cat = b.dataset.cat; renderChips(); renderGrid();
    document.getElementById('filters').scrollIntoView({block:'start', behavior:'smooth'});
  }));
}

function visible(){
  const q = state.q.trim().toLowerCase();
  return state.products.filter(p => {
    if(state.cat !== 'all' && p.cat !== state.cat) return false;
    if(!q) return true;
    const hay = (p.code + ' ' + (p.name || '') + ' ' + catLabel(p.cat) + ' ' + p.cat).toLowerCase();
    return hay.includes(q);
  });
}

function cardHTML(p){
  const alt = (state.lang === 'ar' ? 'تابلوه نقش ' : 'Naqsh tableau ') + p.code;
  const name = p.name || catLabel(p.cat);
  return `<article class="card">
    <div class="ph">
      <a class="ph-link" href="#/p/${p.code}" aria-label="${esc(name + ' · ' + p.code)}">
        <img src="${p.img}" alt="${esc(alt)}" width="${p.w}" height="${p.h}" loading="lazy" decoding="async">
      </a>
      <button class="quickadd" type="button" data-add="${p.code}" aria-label="${esc(T('addToCart'))} · ${esc(p.code)}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
      </button>
    </div>
    <div class="body">
      <span class="cat">${esc(catLabel(p.cat))}</span>
      <a class="ttl" href="#/p/${p.code}"><h3>${esc(p.name || p.code)}</h3></a>
      <span class="code">${esc(T('cardSub'))}</span>
      <div class="row">
        <a class="go" href="#/p/${p.code}">${esc(T('view'))} →</a>
      </div>
    </div>
  </article>`;
}

function renderGrid(){
  const grid = $('#grid'); if(!grid) return;
  const list = visible();
  grid.innerHTML = list.length ? list.map(cardHTML).join('') : `<p class="empty">${esc(T('cartEmpty'))}</p>`;
  const rc = $('#resultCount'); if(rc) rc.textContent = T('results')(list.length);
  const hc = $('#heroCount'); if(hc) hc.textContent = T('results')(state.products.length);
  grid.querySelectorAll('[data-add]').forEach(b => b.addEventListener('click', () => { addToCart(b.dataset.add); openCart(); }));
}

/* ---------- product page ---------- */
/* keep a size like 80×120 from flipping to 120×80 in Arabic text */
const ltr = s => '\u2066' + s + '\u2069';
function productMessage(p, size, qty){
  const L = I18N[state.lang];
  let m = `${L.waOrder} ${p.code}`;
  if(size) m += ` — ${L.sizeWord} ${ltr(size)}`;
  if(qty > 1) m += ` — ${L.qtyWord} ${qty}`;
  return m;
}

function syncPv(p){
  if(!state.pv) return;
  const size = state.pv.size;
  const custom = !!size && state.sizes.indexOf(size) === -1;
  document.querySelectorAll('#pvSizes .size').forEach(b => {
    const v = b.dataset.size;
    b.setAttribute('aria-pressed', String(v === '' ? (!size || custom) : v === size));
  });
  const inp = $('#pvCustom'); if(inp) inp.hidden = !(!size || custom);
  const q = $('#pvQty'); if(q) q.value = state.pv.qty;
  const order = $('#pvOrder'); if(order) order.href = WA(productMessage(p, size, state.pv.qty));
}

function renderProduct(code){
  const p = state.products.find(x => x.code === code);
  if(!p){ showPv(false); return; }
  if(!state.pv || state.pv.code !== code) state.pv = {code, size:'', qty:1};
  const name = p.name || T('pieceName')(catLabel(p.cat));
  const size = state.pv.size;
  const custom = !!size && state.sizes.indexOf(size) === -1;
  const alt = (state.lang === 'ar' ? 'تابلوه نقش ' : 'Naqsh tableau ') + p.code;
  $('#pvCrumb').textContent = p.code;
  $('#pvScroll').innerHTML = `
    <div class="pv-img"><img src="${p.img}" alt="${esc(alt)}" width="${p.w}" height="${p.h}" decoding="async"></div>
    <div class="pv-info">
      <span class="cat">${esc(catLabel(p.cat))}</span>
      <h1>${esc(name)}</h1>
      <span class="pv-code">${esc(T('pvCode'))} · ${esc(p.code)}</span>
      <p>${esc(T('pvNote'))}</p>
      <div class="pv-block">
        <h4>${esc(T('sizeTitle'))}</h4>
        <div class="sizes" id="pvSizes">
          ${state.sizes.map(s => `<button type="button" class="size" data-size="${esc(s)}" aria-pressed="${s === size}"><span dir="ltr">${esc(s)}</span></button>`).join('')}
          <button type="button" class="size alt" data-size="" aria-pressed="${!size || custom}">${esc(T('sizeCustom'))}</button>
        </div>
        <input class="size-input" id="pvCustom" type="text" placeholder="${esc(T('sizeCustomPh'))}" value="${custom ? esc(size) : ''}" ${(!size || custom) ? '' : 'hidden'}>
        <span class="hint">${esc(T('sizeNote'))}</span>
      </div>
      <div class="pv-block pv-qty">
        <h4>${esc(T('qtyLabel'))}</h4>
        <div class="qty"><button type="button" data-dec aria-label="−">−</button><input id="pvQty" value="${state.pv.qty}" inputmode="numeric" aria-label="${esc(T('qtyLabel'))}"><button type="button" data-inc aria-label="+">+</button></div>
      </div>
      <div class="meta">
        <span>${esc(T('metaFactory'))}</span>
        <span>${esc(T('metaSizes'))}</span>
        <span>${esc(T('metaShip'))}</span>
      </div>
    </div>`;
  $('#pvBar').innerHTML = `
    <button type="button" class="btn ghost" id="pvAdd">${esc(T('addToCart'))}</button>
    <a class="btn wa" id="pvOrder" href="${WA(productMessage(p, size, state.pv.qty))}" target="_blank" rel="noopener">${esc(T('orderNow'))}</a>`;

  $('#pvSizes').addEventListener('click', e => {
    const b = e.target.closest('[data-size]'); if(!b) return;
    const inp = $('#pvCustom');
    if(b.dataset.size === ''){ inp.hidden = false; state.pv.size = inp.value.trim(); inp.focus(); }
    else state.pv.size = b.dataset.size;
    syncPv(p);
  });
  $('#pvCustom').addEventListener('input', e => { state.pv.size = e.target.value.trim(); syncPv(p) });
  $('#pvQty').addEventListener('input', e => { state.pv.qty = Math.max(1, Math.min(99, parseInt(e.target.value, 10) || 1)); syncPv(p) });
  $('#pvScroll').querySelectorAll('[data-dec],[data-inc]').forEach(b => b.addEventListener('click', () => {
    state.pv.qty = Math.max(1, Math.min(99, state.pv.qty + (b.hasAttribute('data-inc') ? 1 : -1)));
    syncPv(p);
  }));
  $('#pvAdd').addEventListener('click', () => { addToCart(p.code, state.pv.qty, state.pv.size); openCart() });
  syncPv(p);
}

function showPv(on){
  const pv = $('#pv'); if(!pv) return;
  pv.classList.toggle('on', on);
  pv.setAttribute('aria-hidden', String(!on));
  document.body.classList.toggle('lock', on);
}

function openProduct(code){
  if(!state.products.some(x => x.code === code)) return;
  if(location.hash === '#/p/' + code) renderProduct(code);
  else location.hash = '#/p/' + code;
}

function pvBack(){
  if(state.pvDirect){ state.pvDirect = false; location.replace(location.pathname + location.search + '#collection'); return; }
  if(history.length > 1) history.back(); else location.hash = '#collection';
}

function sharePiece(){
  if(!state.pv) return;
  const p = state.products.find(x => x.code === state.pv.code); if(!p) return;
  const name = p.name || T('pieceName')(catLabel(p.cat));
  const url = location.origin + location.pathname + '#/p/' + p.code;
  if(navigator.share){ navigator.share({ title: 'NAQSH · ' + name, text: name + ' — ' + p.code, url }).catch(() => {}); return; }
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(url).then(() => {
      const c = $('#pvCrumb'); if(!c) return;
      const old = c.textContent; c.textContent = T('linkCopied');
      setTimeout(() => { c.textContent = old }, 1600);
    }).catch(() => {});
  }
}

function setTab(name){
  const tabs = document.querySelectorAll('.tabs .tab');
  if(!tabs.length) return;
  const at = name === null ? (window.scrollY > 260 ? 'shop' : 'home') : name;
  tabs.forEach(t => t.classList.toggle('on', t.dataset.tab === at));
}

function initTabs(){
  const cart = $('#tabCart');
  if(cart) cart.addEventListener('click', openCart);
  let raf = 0;
  window.addEventListener('scroll', () => {
    if(raf) return;
    raf = requestAnimationFrame(() => { raf = 0; const pv = $('#pv'); if(pv && !pv.classList.contains('on')) setTab(null) });
  }, { passive: true });
  setTab(null);
}

function route(){
  const m = /^#\/p\/([A-Za-z0-9_-]+)/.exec(location.hash || '');
  if(m){
    const p = state.products.find(x => x.code === m[1]);
    if(!p){ showPv(false); return; }
    renderProduct(m[1]);
    const scroller = $('#pvScroll'); if(scroller) scroller.scrollTop = 0;
    showPv(true);
    document.title = (p.name || T('pieceName')(catLabel(p.cat))) + ' · ' + p.code + ' | NAQSH';
    setTab('');
  } else {
    showPv(false);
    document.title = state.lang === 'ar' ? 'نقش | تابلوهات من المصنع — نقش.. يحكي بيتك' : 'NAQSH | Tableaux from the workshop';
    setTab(null);
  }
}

/* ---------- cart ---------- */
function cartCount(){ return state.cart.reduce((n, i) => n + i.qty, 0) }
function saveCart(){ store.set('naqsh_cart_v1', state.cart); paintCount() }
function paintCount(){
  const n = cartCount();
  const c = $('#cartCount'); if(c){ c.textContent = n; c.hidden = n === 0; }
  const b = $('#tabBadge'); if(b){ b.textContent = n; b.hidden = n === 0; }
}
const lineKey = (code, size) => code + '|' + (size || '');
function addToCart(code, qty = 1, size = ''){
  const k = lineKey(code, size);
  const line = state.cart.find(i => lineKey(i.code, i.size) === k);
  if(line) line.qty = Math.min(99, line.qty + qty); else state.cart.push({code, qty, size});
  saveCart(); renderCart();
}
function setQty(key, qty){
  const line = state.cart.find(i => lineKey(i.code, i.size) === key); if(!line) return;
  line.qty = Math.max(1, Math.min(99, qty));
  saveCart(); renderCart();
}
function removeLine(key){
  state.cart = state.cart.filter(i => lineKey(i.code, i.size) !== key);
  saveCart(); renderCart();
}
function cartRows(){
  return state.cart.map(i => {
    const p = state.products.find(x => x.code === i.code) || {code:i.code, img:'', cat:''};
    return {...i, p, key: lineKey(i.code, i.size)};
  });
}
function renderCart(){
  const box = $('#cartItems'), foot = $('#cartFoot'); if(!box) return;
  const rows = cartRows();
  if(!rows.length){
    box.innerHTML = `<p class="emptycart">${esc(T('cartEmpty'))}</p>`;
    foot.innerHTML = '';
    return;
  }
  box.innerHTML = rows.map(r => `
    <div class="ci">
      <img src="${r.p.img}" alt="${esc(r.p.code)}" loading="lazy">
      <div class="t">
        <b>${esc(r.p.code)}</b>
        <span>${esc(catLabel(r.p.cat))}${r.size ? ' · ' + esc(T('sizeWord')) + ' <span dir="ltr">' + esc(r.size) + '</span>' : ''}</span>
        <div class="qty">
          <button type="button" data-q="${esc(r.key)}" data-d="-1">−</button>
          <input value="${r.qty}" inputmode="numeric" data-qi="${esc(r.key)}" aria-label="qty">
          <button type="button" data-q="${esc(r.key)}" data-d="1">+</button>
        </div>
      </div>
      <button type="button" class="rm" data-rm="${esc(r.key)}">${esc(T('remove'))}</button>
    </div>`).join('');
  foot.innerHTML = `
    <div class="sum"><span>${esc(T('cartTitle'))}</span><b>${cartCount()} ${esc(T('items'))}</b></div>
    <form class="form" id="orderForm" novalidate>
      <div class="two">
        <div><label for="oName">${esc(T('fName'))}</label><input id="oName" autocomplete="name" required><div class="err" id="eName">${esc(T('errName'))}</div></div>
        <div><label for="oPhone">${esc(T('fPhone'))}</label><input id="oPhone" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx" required><div class="err" id="ePhone">${esc(T('errPhone'))}</div></div>
      </div>
      <div><label for="oGov">${esc(T('fGov'))}</label><select id="oGov"><option value="">${esc(T('chooseGov'))}</option>${GOVS.map(g => `<option value="${esc(state.lang==='ar'?g[0]:g[1])}">${esc(state.lang==='ar'?g[0]:g[1])}</option>`).join('')}</select><div class="err" id="eGov">${esc(T('errGov'))}</div></div>
      <div><label for="oAddr">${esc(T('fAddr'))}</label><input id="oAddr" autocomplete="street-address" required><div class="err" id="eAddr">${esc(T('errAddr'))}</div></div>
      <div><label for="oNotes">${esc(T('fNotes'))}</label><textarea id="oNotes" rows="2" placeholder="${esc(T('fNotesPh'))}"></textarea></div>
      <button type="submit" class="btn wa" style="width:100%;margin-top:4px">${esc(T('submit'))}</button>
      <span class="hint">${esc(T('hint'))}</span>
    </form>`;
  box.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => {
    const r = rows.find(x => x.key === b.dataset.q);
    if(r) setQty(b.dataset.q, r.qty + (+b.dataset.d));
  }));
  box.querySelectorAll('[data-qi]').forEach(inp => inp.addEventListener('change', () => setQty(inp.dataset.qi, +inp.value || 1)));
  box.querySelectorAll('[data-rm]').forEach(b => b.addEventListener('click', () => removeLine(b.dataset.rm)));
  $('#orderForm').addEventListener('submit', submitOrder);
}

function orderMessage(data){
  const L = I18N[state.lang];
  const lines = cartRows().map(r => `• ${r.p.code} × ${r.qty}` + (r.size ? ` — ${L.sizeWord} ${ltr(r.size)}` : '')).join('\n');
  const parts = [L.orderIntro, '', lines, ''];
  parts.push(`${L.orderName}: ${data.name}`);
  parts.push(`${L.orderPhone}: ${data.phone}`);
  parts.push(`${L.orderGov}: ${data.gov}`);
  parts.push(`${L.orderAddr}: ${data.addr}`);
  if(data.notes) parts.push(`${L.orderNotes}: ${data.notes}`);
  parts.push('', `${L.orderFrom} ${SITE}`);
  return parts.join('\n');
}

function submitOrder(e){
  e.preventDefault();
  const name = $('#oName').value.trim(), phone = $('#oPhone').value.replace(/[\s-]/g,'');
  const gov = $('#oGov').value, addr = $('#oAddr').value.trim(), notes = $('#oNotes').value.trim();
  const bad = {eName: name.length < 2, ePhone: !/^01[0125][0-9]{8}$/.test(phone), eGov: !gov, eAddr: addr.length < 5};
  let first = null;
  Object.entries(bad).forEach(([id, on]) => {
    const el = document.getElementById(id); if(!el) return;
    el.classList.toggle('on', on);
    if(on && !first) first = el.previousElementSibling;
  });
  if(Object.values(bad).some(Boolean)){ first && first.focus(); return; }
  const msg = orderMessage({name, phone, gov, addr, notes});
  const win = window.open(WA(msg), '_blank', 'noopener');
  if(!win) location.href = WA(msg);
}

/* ---------- drawer ---------- */
function openCart(){
  renderCart();
  $('#drawer').classList.add('on'); $('#drawer').setAttribute('aria-hidden','false');
  $('#scrim').classList.add('on'); document.body.classList.add('lock');
}
function closeCart(){
  $('#drawer').classList.remove('on'); $('#drawer').setAttribute('aria-hidden','true');
  $('#scrim').classList.remove('on');
  const pv = $('#pv');
  document.body.classList.toggle('lock', !!(pv && pv.classList.contains('on')));
}

/* ---------- language ---------- */
function applyLang(lang){
  state.lang = lang;
  const L = I18N[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = L.dir;
  document.title = lang === 'ar' ? 'نقش | تابلوهات من المصنع — نقش.. يحكي بيتك' : 'NAQSH | Tableaux from the workshop';
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = T(el.dataset.i18n) });
  document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = T(el.dataset.i18nHtml) });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = T(el.dataset.i18nPh) });
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  document.getElementById('waCustom').href = WA(T('waCustom'));
  document.getElementById('waWhole').href = WA(T('waWhole'));
  document.getElementById('waFoot').href = WA(T('waHello'));
  document.getElementById('waFab').href = WA(T('waHello'));
  const tabWa = document.getElementById('tabWa');
  if(tabWa){ tabWa.href = WA(T('waHello')); tabWa.target = '_blank'; tabWa.rel = 'noopener' }
  const pvOpen = document.getElementById('pv');
  if(pvOpen && pvOpen.classList.contains('on') && state.pv && state.pv.code) renderProduct(state.pv.code);
  renderChips(); renderGrid(); renderCart();
  store.set('naqsh_lang', lang);
}

/* ---------- boot ---------- */
async function boot(){
  const saved = store.get('naqsh_lang', 'ar');
  state.lang = saved === 'en' ? 'en' : 'ar';
  state.cart = store.get('naqsh_cart_v1', []) || [];
  try{
    const res = await fetch('assets/data.json', {cache:'no-cache'});
    const data = await res.json();
    state.products = data.products || [];
    state.sizes = (data.sizes && data.sizes.length) ? data.sizes : ['30×40','40×60','50×70','60×90','70×100'];
    state.cats = data.categories || null;
  }catch(e){ state.products = []; console.error('catalog failed', e); }
  state.cart = state.cart.filter(i => state.products.some(p => p.code === i.code));
  paintCount();
  applyLang(state.lang);

  $('#openCart').addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeCart);
  $('#scrim').addEventListener('click', closeCart);
  const pdClose = $('#pdClose'); if(pdClose) pdClose.addEventListener('click', () => $('#pd').close());
  $('#q').addEventListener('input', e => { state.q = e.target.value; renderGrid() });
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && $('#drawer').classList.contains('on')) closeCart() });
  const pd = $('#pd'); if(pd) pd.addEventListener('click', e => { if(e.target.id === 'pd') e.currentTarget.close() });
  const hero = document.querySelector('.hero'), fab = document.getElementById('waFab');
  if(hero && fab && 'IntersectionObserver' in window){
    new IntersectionObserver(([e]) => fab.classList.toggle('show', !e.isIntersecting), {rootMargin:'-40px 0px 0px 0px'}).observe(hero);
  } else if(fab){ fab.classList.add('show') }

  /* app shell: routing, bottom tabs, launch screen */
  initTabs();
  const back = $('#pvBack'), share = $('#pvShare');
  if(back) back.addEventListener('click', pvBack);
  if(share) share.addEventListener('click', sharePiece);
  route();
  window.addEventListener('hashchange', route);
  const splash = document.getElementById('splash');
  if(splash){
    /* keep the launch screen up for a beat so it reads as an app opening, not a flash */
    const left = Math.max(0, 950 - (performance.now() - BOOT_T0));
    setTimeout(() => {
      splash.classList.add('gone');
      setTimeout(() => splash.remove(), 800);
    }, left);
  }
}
document.addEventListener('DOMContentLoaded', boot);

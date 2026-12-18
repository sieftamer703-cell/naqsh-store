/* NAQSH storefront */
const PHONE = '201021199543';
const WA = t => 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(t);
const SITE = 'https://sieftamer703-cell.github.io/naqsh-store/';

const I18N = {
 ar: {
  dir:'rtl', slogan:'نقش.. يحكي بيتك',
  strip1:'من المصنع على طول', strip2:'جملة وقطاعي', strip3:'أي مقاس وأي تصميم', strip4:'توصيل لكل المحافظات',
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
  cartTitle:'سلة الطلب', cartEmpty:'السلة فاضية. اختار قطعة من المجموعة وارجع هنا.',
  items:'قطعة', remove:'شيل', addToCart:'ضيف للسلة', view:'التفاصيل', askWa:'اسأل على واتساب',
  note:'كل التصاميم متاحة بكل المقاسات — ولو عندك مقاس مخصوص اطلبه في الملاحظات.',
  all:'الكل', results:n=>`${n} قطعة`,
  cats:{calligraphy:'خط عربي',relief:'بروز',floral:'ورود وذهب',scenes:'مناظر وبورتريه'},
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
  cartTitle:'Your order', cartEmpty:'Your cart is empty. Pick a piece from the collection and come back.',
  items:'pcs', remove:'Remove', addToCart:'Add to cart', view:'Details', askWa:'Ask on WhatsApp',
  note:'Every design is available in every size — if you need a specific size, add it in the notes.',
  all:'All', results:n=>`${n} pieces`,
  cats:{calligraphy:'Calligraphy',relief:'Relief',floral:'Florals & gold',scenes:'Scenes & portraits'},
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

const state = { lang:'ar', cat:'all', q:'', products:[], cart:[], open:null };

const T = k => (I18N[state.lang][k] ?? I18N.ar[k] ?? k);
const store = {
  get(k, d){ try{ return JSON.parse(localStorage.getItem(k)) ?? d }catch(e){ return d } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)) }catch(e){} }
};
const fmt = n => String(n);
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- rendering ---------- */
function catLabel(c){ return T('cats')[c] || c }
function catKeys(){ return ['all','calligraphy','relief','floral','scenes'] }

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
    const hay = (p.code + ' ' + catLabel(p.cat) + ' ' + p.cat).toLowerCase();
    return hay.includes(q);
  });
}

function cardHTML(p){
  const alt = (state.lang === 'ar' ? 'تابلوه نقش ' : 'Naqsh tableau ') + p.code;
  return `<article class="card">
    <div class="ph">
      <img src="${p.img}" alt="${esc(alt)}" width="${p.w}" height="${p.h}" loading="lazy" decoding="async">
      <div class="acts">
        <button type="button" class="btn gold" data-add="${p.code}">${esc(T('addToCart'))}</button>
        <button type="button" class="btn ghost" data-view="${p.code}" style="background:#fff">${esc(T('view'))}</button>
      </div>
    </div>
    <div class="body">
      <span class="cat">${esc(catLabel(p.cat))}</span>
      <h3>${esc(p.code)}</h3>
      <span class="code">${esc(state.lang==='ar' ? 'تابلوه نقش · من المصنع' : 'Naqsh tableau · from the workshop')}</span>
      <div class="row">
        <a href="${WA(T('waAsk') + p.code.replace('NQ-',''))}" target="_blank" rel="noopener">${esc(T('askWa'))}</a>
        <button type="button" data-view="${p.code}" style="font-weight:700;color:var(--gold)">${esc(T('view'))} →</button>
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
  grid.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => openProduct(b.dataset.view)));
}

/* ---------- product dialog ---------- */
function openProduct(code){
  const p = state.products.find(x => x.code === code); if(!p) return;
  const d = $('#pd');
  $('#pdBody').innerHTML = `
    <div class="pic"><img src="${p.img}" alt="${esc(p.code)}" width="${p.w}" height="${p.h}"></div>
    <div class="info">
      <span class="cat">${esc(catLabel(p.cat))}</span>
      <h3>${esc(p.code)}</h3>
      <span class="code">${esc(state.lang==='ar' ? 'تابلوه نقش — من المصنع' : 'Naqsh tableau — from the workshop')}</span>
      <p>${esc(T('note'))}</p>
      <div class="meta">
        <span>${esc(T('metaFactory'))}</span>
        <span>${esc(T('metaSizes'))}</span>
        <span>${esc(T('metaShip'))}</span>
      </div>
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
        <div class="qty"><button type="button" data-dec>−</button><input id="pdQty" value="1" inputmode="numeric" aria-label="qty"><button type="button" data-inc>+</button></div>
        <button type="button" class="btn gold" id="pdAdd">${esc(T('addToCart'))}</button>
      </div>
      <div class="cta"><a class="btn wa" href="${WA(T('waAsk') + p.code.replace('NQ-',''))}" target="_blank" rel="noopener">${esc(T('askWa'))}</a></div>
    </div>`;
  const qty = $('#pdQty');
  $('#pdBody [data-dec]').onclick = () => qty.value = Math.max(1, (+qty.value || 1) - 1);
  $('#pdBody [data-inc]').onclick = () => qty.value = Math.min(99, (+qty.value || 1) + 1);
  $('#pdAdd').onclick = () => { addToCart(p.code, +qty.value || 1); d.close(); openCart(); };
  if(!d.open) d.showModal();
}

/* ---------- cart ---------- */
function cartCount(){ return state.cart.reduce((n, i) => n + i.qty, 0) }
function saveCart(){ store.set('naqsh_cart_v1', state.cart); paintCount() }
function paintCount(){
  const c = $('#cartCount'); const n = cartCount();
  c.textContent = n; c.hidden = n === 0;
}
function addToCart(code, qty = 1){
  const line = state.cart.find(i => i.code === code);
  if(line) line.qty = Math.min(99, line.qty + qty); else state.cart.push({code, qty});
  saveCart(); renderCart();
}
function setQty(code, qty){
  const line = state.cart.find(i => i.code === code); if(!line) return;
  line.qty = Math.max(1, Math.min(99, qty));
  saveCart(); renderCart();
}
function removeLine(code){
  state.cart = state.cart.filter(i => i.code !== code);
  saveCart(); renderCart();
}
function cartRows(){
  return state.cart.map(i => {
    const p = state.products.find(x => x.code === i.code) || {code:i.code, img:'', cat:''};
    return {...i, p};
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
        <span>${esc(catLabel(r.p.cat))}</span>
        <div class="qty">
          <button type="button" data-q="${r.p.code}" data-d="-1">−</button>
          <input value="${r.qty}" inputmode="numeric" data-qi="${r.p.code}" aria-label="qty">
          <button type="button" data-q="${r.p.code}" data-d="1">+</button>
        </div>
      </div>
      <button type="button" class="rm" data-rm="${r.p.code}">${esc(T('remove'))}</button>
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
    const r = rows.find(x => x.p.code === b.dataset.q);
    setQty(b.dataset.q, r.qty + (+b.dataset.d));
  }));
  box.querySelectorAll('[data-qi]').forEach(inp => inp.addEventListener('change', () => setQty(inp.dataset.qi, +inp.value || 1)));
  box.querySelectorAll('[data-rm]').forEach(b => b.addEventListener('click', () => removeLine(b.dataset.rm)));
  $('#orderForm').addEventListener('submit', submitOrder);
}

function orderMessage(data){
  const L = I18N[state.lang];
  const lines = cartRows().map(r => `• ${r.p.code} × ${r.qty}`).join('\n');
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
  $('#scrim').classList.remove('on'); document.body.classList.remove('lock');
}

/* ---------- language ---------- */
function applyLang(lang){
  state.lang = lang;
  const L = I18N[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = L.dir;
  document.title = lang === 'ar' ? 'نقش | تابلوهات من المصنع — فن يحكي بيتك' : 'NAQSH | Tableaux from the workshop';
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = T(el.dataset.i18n) });
  document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = T(el.dataset.i18nHtml) });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = T(el.dataset.i18nPh) });
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  document.getElementById('waCustom').href = WA(T('waCustom'));
  document.getElementById('waWhole').href = WA(T('waWhole'));
  document.getElementById('waFoot').href = WA(T('waHello'));
  document.getElementById('waFab').href = WA(T('waHello'));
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
  }catch(e){ state.products = []; console.error('catalog failed', e); }
  state.cart = state.cart.filter(i => state.products.some(p => p.code === i.code));
  paintCount();
  applyLang(state.lang);

  $('#openCart').addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeCart);
  $('#scrim').addEventListener('click', closeCart);
  $('#pdClose').addEventListener('click', () => $('#pd').close());
  $('#q').addEventListener('input', e => { state.q = e.target.value; renderGrid() });
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && $('#drawer').classList.contains('on')) closeCart() });
  $('#pd').addEventListener('click', e => { if(e.target.id === 'pd') e.currentTarget.close() });
  const hero = document.querySelector('.hero'), fab = document.getElementById('waFab');
  if(hero && fab && 'IntersectionObserver' in window){
    new IntersectionObserver(([e]) => fab.classList.toggle('show', !e.isIntersecting), {rootMargin:'-40px 0px 0px 0px'}).observe(hero);
  } else if(fab){ fab.classList.add('show') }
}
document.addEventListener('DOMContentLoaded', boot);

/* NAQSH — app layer
   · registers the service worker (offline shell)
   · install button + one-tap install prompt on Android/Chrome
   · "add to home screen" hint on iPhone
   · update toast when a new version lands
   No dependencies, no tracking, no network calls of its own. */
(function () {
  'use strict';

  var L = {
    ar: {
      install: 'ثبّت التطبيق',
      title: 'ثبّت نقش على موبايلك',
      body: 'يفتح من الشاشة الرئيسية زي أي تطبيق. أول زيارة بتحفظ الكتالوج والصور، وبعدها بيشتغل من غير نت.',
      ok: 'تثبيت', later: 'مش دلوقتي',
      iosTitle: 'ثبّت نقش على الآيفون',
      iosBody: 'من سفاري: اضغط زر المشاركة في الشريط تحت، وبعدين اختار «إضافة إلى الشاشة الرئيسية».',
      iosOk: 'تم',
      update: 'فيه نسخة جديدة من التطبيق', reload: 'تحديث'
    },
    en: {
      install: 'Install app',
      title: 'Install NAQSH on your phone',
      body: 'It opens from your home screen like an app. The first visit saves the catalog and photos, so it works offline after that.',
      ok: 'Install', later: 'Not now',
      iosTitle: 'Install NAQSH on iPhone',
      iosBody: 'In Safari, tap the Share button in the toolbar, then choose “Add to Home Screen”.',
      iosOk: 'Got it',
      update: 'A new version of the app is ready', reload: 'Update'
    }
  };

  var lang = function () { return document.documentElement.lang === 'en' ? 'en' : 'ar'; };
  var t = function (k) { return (L[lang()][k] || L.ar[k]); };
  var standalone = function () {
    return window.matchMedia('(display-mode: standalone)').matches ||
           window.matchMedia('(display-mode: fullscreen)').matches ||
           window.navigator.standalone === true;
  };
  var iOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  var store = {
    get: function (k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  var deferred = null, installBtn = null, sheet = null, toast = null;

  /* ---------- install button in the header ---------- */
  function buildInstallButton() {
    var tools = document.querySelector('.tools');
    if (!tools || installBtn) return;
    installBtn = document.createElement('button');
    installBtn.type = 'button';
    installBtn.className = 'iconbtn install';
    installBtn.id = 'installBtn';
    installBtn.hidden = true;
    installBtn.innerHTML =
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">' +
      '<path d="M12 4v10"/><path d="m8 11 4 4 4-4"/><path d="M5 19h14"/></svg>';
    installBtn.addEventListener('click', promptInstall);
    tools.insertBefore(installBtn, tools.firstChild);
    paint();
  }

  /* ---------- bottom sheet ---------- */
  function buildSheet() {
    if (sheet) return;
    sheet = document.createElement('div');
    sheet.className = 'sheet-wrap';
    sheet.id = 'pwaSheet';
    sheet.setAttribute('aria-hidden', 'true');
    sheet.innerHTML =
      '<div class="sheet-back" data-close></div>' +
      '<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="pwaSheetTitle">' +
        '<img class="sheet-icon" src="icons/icon-192.png" alt="" width="64" height="64">' +
        '<h3 id="pwaSheetTitle"></h3>' +
        '<p id="pwaSheetBody"></p>' +
        '<div class="sheet-acts">' +
          '<button type="button" class="btn gold" id="pwaSheetOk"></button>' +
          '<button type="button" class="btn ghost" data-close id="pwaSheetNo"></button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(sheet);
    sheet.querySelectorAll('[data-close]').forEach(function (el) {
      el.addEventListener('click', hideSheet);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sheet.classList.contains('on')) hideSheet();
    });
  }

  function showSheet(opts) {
    buildSheet();
    sheet.querySelector('#pwaSheetTitle').textContent = opts.title;
    sheet.querySelector('#pwaSheetBody').textContent = opts.body;
    var ok = sheet.querySelector('#pwaSheetOk');
    var no = sheet.querySelector('#pwaSheetNo');
    ok.textContent = opts.ok;
    ok.onclick = function () { hideSheet(); if (opts.onOk) opts.onOk(); };
    if (opts.later) { no.textContent = opts.later; no.hidden = false; } else { no.hidden = true; }
    sheet.classList.add('on');
    sheet.setAttribute('aria-hidden', 'false');
  }

  function hideSheet() {
    if (!sheet) return;
    sheet.classList.remove('on');
    sheet.setAttribute('aria-hidden', 'true');
  }

  /* ---------- install flow ---------- */
  function promptInstall() {
    if (deferred) {
      var p = deferred;
      deferred = null;
      p.prompt();
      p.userChoice.then(function () { deferred = null; paint(); }).catch(function () {});
      return;
    }
    if (iOS) {
      store.set('naqsh_ios_hint', Date.now());
      showSheet({ title: t('iosTitle'), body: t('iosBody'), ok: t('iosOk') });
      return;
    }
    showSheet({ title: t('title'), body: t('body'), ok: t('ok'), later: t('later'), onOk: promptInstall });
  }

  function snoozed() {
    var seen = store.get('naqsh_install_dismissed', 0);
    return seen && (Date.now() - seen) < 14 * 24 * 3600 * 1000;
  }

  function offerInstall() {
    if (standalone() || snoozed()) return;
    if (iOS) {
      store.set('naqsh_ios_hint', Date.now());
      showSheet({ title: t('iosTitle'), body: t('iosBody'), ok: t('iosOk') });
      return;
    }
    showSheet({
      title: t('title'), body: t('body'), ok: t('ok'), later: t('later'),
      onOk: function () {
        if (deferred) { var p = deferred; deferred = null; p.prompt(); p.userChoice.then(paint).catch(paint); }
        else promptInstall();
      }
    });
    var no = sheet.querySelector('#pwaSheetNo');
    if (no) no.addEventListener('click', function () { store.set('naqsh_install_dismissed', Date.now()); }, { once: true });
  }

  /* only ask once the visitor has shown interest: scrolled the store, opened a piece or the cart */
  function armOffer() {
    if (standalone() || snoozed() || window.__naqshOfferArmed) return;
    window.__naqshOfferArmed = true;
    var fired = false;
    var fire = function () {
      if (fired) return;
      fired = true;
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('click', onClick);
      setTimeout(offerInstall, 700);
    };
    var onScroll = function () {
      if (window.scrollY > Math.min(680, window.innerHeight * 0.85)) fire();
    };
    var onClick = function (e) {
      if (e.target.closest && e.target.closest('.ph-link, [data-add], #tabCart, #openCart')) fire();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('click', onClick);
  }

  /* ---------- update toast ---------- */
  function buildToast() {
    if (toast) return;
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.id = 'pwaToast';
    toast.innerHTML = '<span id="pwaToastText"></span><button type="button" class="btn gold sm" id="pwaToastBtn"></button>';
    document.body.appendChild(toast);
  }
  function showUpdate(worker) {
    buildToast();
    toast.querySelector('#pwaToastText').textContent = t('update');
    var btn = toast.querySelector('#pwaToastBtn');
    btn.textContent = t('reload');
    btn.onclick = function () {
      if (worker) worker.postMessage('SKIP_WAITING');
      location.reload();
    };
    toast.classList.add('on');
  }

  /* ---------- paint labels for the current language ---------- */
  function paint() {
    if (installBtn) {
      installBtn.setAttribute('aria-label', t('install'));
      installBtn.title = t('install');
      installBtn.hidden = standalone();
    }
    if (toast) toast.querySelector('#pwaToastText').textContent = t('update');
  }

  /* ---------- boot ---------- */
  function start() {
    buildInstallButton();

    window.addEventListener('bip', function () {
      if (window.__bip) {
        deferred = window.__bip;
        if (installBtn) installBtn.hidden = standalone();
        armOffer();
      }
    });
    if (window.__bip) window.dispatchEvent(new Event('bip'));

    window.addEventListener('appinstalled', function () {
      deferred = null;
      store.set('naqsh_install_dismissed', Date.now());
      if (installBtn) installBtn.hidden = true;
      hideSheet();
    });

    if (iOS && !standalone()) {
      var hinted = store.get('naqsh_ios_hint', 0);
      if (!hinted || (Date.now() - hinted) > 30 * 24 * 3600 * 1000) {
        window.__naqshIosHint = true;
        armOffer();
      }
    }

    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-lang]');
      if (b) setTimeout(paint, 0);
    });

    if (!('serviceWorker' in navigator)) return;
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { scope: './' }).then(function (reg) {
        if (reg.waiting && navigator.serviceWorker.controller) showUpdate(reg.waiting);
        reg.addEventListener('updatefound', function () {
          var w = reg.installing;
          if (!w) return;
          w.addEventListener('statechange', function () {
            if (w.state === 'installed' && navigator.serviceWorker.controller) showUpdate(w);
          });
        });
      }).catch(function (err) {
        console.warn('service worker registration failed', err);
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

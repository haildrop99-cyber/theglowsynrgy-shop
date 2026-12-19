/* pale seraph — shared layout, products, cart */
(function () {
  'use strict';

  var IMG = 'assets/img/';
  var PRODUCTS = [
    { id: 'halo-pearl-band', cat: 'halos', name: 'halo pearl band', opt: 'two options', sub: '헤일로 진주 헤어밴드 — 새틴 리본 디테일', price: 38000, was: 42000, img: 'prod-claws.jpg', colors: ['pearl white', 'silver'] },
    { id: 'seraph-wing-clip', cat: 'wings', name: 'seraph wing clip', opt: 'set of 2', sub: '세라핌 날개 헤어클립 2개 세트', price: 24000, img: 'prod-socks.jpg', colors: ['silver'] },
    { id: 'cherub-heart-locket', cat: 'relics', name: 'cherub heart locket', opt: 'silver 925', sub: '케루빔 하트 로켓 목걸이', price: 42000, was: 46000, img: 'prod-collar.jpg', colors: ['silver'] },
    { id: 'rosary-cross-earring', cat: 'relics', name: 'rosary cross earring', opt: 'unbalance', sub: '로사리오 크로스 언밸런스 귀걸이', price: 19000, img: 'prod-wing.jpg', colors: ['silver'] },
    { id: 'cloud-lace-shrug', cat: 'ribbons', name: 'cloud lace shrug', opt: '재입고 예정', sub: '클라우드 레이스 볼레로', price: 89000, img: 'prod-claws.jpg', soldOut: true, colors: ['ivory'] },
    { id: 'chapel-slip-dress', cat: 'ribbons', name: 'chapel slip dress', opt: 'ivory satin', sub: '채플 새틴 슬립 드레스', price: 128000, img: 'prod-wing.jpg', colors: ['ivory'] },
    { id: 'feather-wing-bag', cat: 'wings', name: 'feather wing bag', opt: 'mini', sub: '페더 윙 미니 백', price: 56000, was: 60000, img: 'prod-collar.jpg', colors: ['white'] },
    { id: 'wing-lace-socks', cat: 'ribbons', name: 'wing lace socks', opt: 'two colors', sub: '윙 레이스 삭스', price: 15000, img: 'prod-claws.jpg', colors: ['white', 'black'] },
    { id: 'halo-ring', cat: 'halos', name: 'halo ring', opt: 'free size', sub: '헤일로 링 (프리 사이즈)', price: 32000, img: 'prod-jeans.jpg', colors: ['silver'] }
  ];
  var CATS = ['all', 'halos', 'wings', 'ribbons', 'relics'];
  var TICKER = 'Launching 2026 WINTER pale seraph «halo» pieces OPEN';

  function won(n) { return n.toLocaleString('ko-KR') + '원'; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function byId(id) { for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i]; return null; }
  function $(sel, root) { return (root || document).querySelector(sel); }

  /* ---------- cart (localStorage, per browser) ---------- */
  function readCart() { try { return JSON.parse(localStorage.getItem('ps_cart') || '[]'); } catch (e) { return []; } }
  function writeCart(c) { try { localStorage.setItem('ps_cart', JSON.stringify(c)); } catch (e) {} updateCount(); }
  function cartCount() { return readCart().reduce(function (n, l) { return n + l.qty; }, 0); }
  function updateCount() {
    var n = cartCount();
    document.querySelectorAll('[data-cart-count]').forEach(function (el) { el.textContent = n; });
  }

  /* ---------- shared chrome ---------- */
  var ICON = {
    search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0f0f0f" stroke-width="2.4" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>',
    user: '<svg width="16" height="16" viewBox="0 0 24 24" fill="#0f0f0f" aria-hidden="true"><circle cx="12" cy="8" r="5"/><path d="M3 22c0-5 4-8 9-8s9 3 9 8z"/></svg>',
    bag: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#0f0f0f" stroke-width="2.2" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    close: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0f0f0f" stroke-width="1.4" aria-hidden="true"><path d="M4 4l16 16M20 4 4 20"/></svg>',
    up: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0f0f0f" stroke-width="2" aria-hidden="true"><path d="M12 20V4M5 11l7-7 7 7"/></svg>'
  };

  function chrome(page, overlay) {
    var cur = function (p) { return page === p ? ' aria-current="page"' : ''; };
    var ticker = '<div class="ticker" aria-hidden="true"><div class="ticker-track">' +
      [1, 2, 3, 4].map(function () { return '<span>' + TICKER + '</span>'; }).join('') + '</div></div>';
    var header =
      '<header class="site-header' + (overlay ? ' overlay' : '') + '"><div class="hd">' +
      '<a class="logo" href="index.html" aria-label="pale seraph home"><img src="' + IMG + 'logo-heart-sm.png" alt=""><span class="word">pale seraph</span></a>' +
      '<nav class="nav" aria-label="main"><a href="index.html"' + cur('home') + '>pale seraph</a><a href="shop.html"' + cur('shop') + '>shop</a><a href="index.html#chapel">chapel</a><a href="#letters">letters</a><a href="#help">help</a></nav>' +
      '<div class="icons"><button type="button" data-open-menu aria-label="검색 search">' + ICON.search + '</button><a href="#login" aria-label="로그인 log in">' + ICON.user + '</a><a href="cart.html" aria-label="장바구니 cart">' + ICON.bag + '<span class="badge" data-cart-count>0</span></a></div>' +
      '<div class="m-actions"><a href="cart.html">Cart: <span data-cart-count>0</span></a><button type="button" data-open-menu aria-expanded="false" aria-controls="menu">Menu</button></div>' +
      '</div></header>';
    var menu =
      '<div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="menu">' +
      '<div class="menu-top"><a class="logo" href="index.html"><img src="' + IMG + 'logo-heart-sm.png" alt="" style="width:25px;height:38px"><span class="word" style="display:inline">pale seraph</span></a>' +
      '<button type="button" class="icon-btn" data-close-menu aria-label="메뉴 닫기 close">' + ICON.close + '</button></div>' +
      '<nav class="menu-nav" aria-label="menu"><a href="index.html">pale seraph</a><a href="shop.html">shop</a>' +
      '<div class="menu-sub">' + CATS.map(function (c) { return '<a href="shop.html#' + c + '">' + c + '</a>'; }).join('') + '</div>' +
      '<a href="index.html#chapel">chapel</a><a href="#letters" data-close-menu>letters</a><a href="#help" data-close-menu>help</a></nav>' +
      '<div class="menu-bottom"><form class="search" action="shop.html" role="search"><label for="q">Search</label><div class="search-row"><input id="q" name="q" type="search" placeholder="halo, pearl, ribbon…"><button type="submit" aria-label="검색">' + ICON.search + '</button></div></form>' +
      '<div class="menu-links"><div><a href="#login">Log in</a><a href="#mypage">Mypage</a><a href="#notice">Notice</a></div><div><a href="#kr">KR</a><a href="#en" class="muted">EN</a></div></div></div></div>';
    var footer =
      '<footer class="site-footer" id="help"><div class="biz">' +
      '<p>Company Name: pale seraph | Owner: [대표자명] | Personal Info Manager: [담당자] | Phone: [전화번호] | Email: [이메일]</p>' +
      '<p>Address: [사업장 주소] | Business Registration Number: [사업자등록번호] | Business License: [통신판매업 신고번호]</p>' +
      '<p class="links"><a href="#terms">Terms of Use</a><a href="#privacy">Privacy Policy</a><a href="#biz">Confirm Entrepreneur Information</a></p>' +
      '<p class="copy">Copyright © pale seraph. All rights reserved.</p></div>' +
      '<div class="foot-right" id="letters"><a href="#readme">*read me</a><a href="#instagram">instagram</a></div></footer>' +
      '<footer class="m-foot"><div class="links"><a href="#instagram">Instagram</a><a href="#terms">Terms of Service</a><a href="#agree">Agreements</a><a href="#guide">Guide</a></div>' +
      '<div class="cc"><p>Customer Center</p><p>[전화번호] · [이메일]<br>평일 [운영시간] / 주말·공휴일 휴무</p></div>' +
      '<p class="legal">상호 pale seraph | 대표 [대표자명] | 사업자등록번호 [번호] | 통신판매업 [번호] | 주소 [사업장 주소]<br>© pale seraph. All rights reserved.</p></footer>' +
      '<a class="to-top" href="#top" aria-label="맨 위로">' + ICON.up + '</a>';

    $('#chrome-top').innerHTML = ticker + header + menu;
    $('#chrome-bottom').innerHTML = footer;

    var menuEl = $('#menu');
    var openers = document.querySelectorAll('[data-open-menu]');
    function setMenu(open) {
      menuEl.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
      openers.forEach(function (b) { b.setAttribute('aria-expanded', open ? 'true' : 'false'); });
      if (open) { var q = $('#q'); if (q) q.focus(); }
    }
    openers.forEach(function (b) { b.addEventListener('click', function () { setMenu(true); }); });
    document.querySelectorAll('[data-close-menu]').forEach(function (b) { b.addEventListener('click', function () { setMenu(false); }); });
    menuEl.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    updateCount();
  }

  function card(p) {
    return '<a class="card" href="product.html?id=' + p.id + '">' +
      '<img src="' + IMG + p.img + '" alt="' + esc(p.name) + '" loading="lazy">' +
      '<span class="name">' + esc(p.name) + '</span>' +
      '<span class="opt">' + esc(p.opt) + '</span>' +
      '<span class="price">' + won(p.price) + (p.was ? ' <s>' + won(p.was) + '</s>' : '') + (p.soldOut ? ' (Sold Out)' : '') + '</span></a>';
  }

  /* ---------- pages ---------- */
  function home() {
    $('#home-grid').innerHTML = PRODUCTS.slice(0, 6).map(card).join('');
  }

  function shop() {
    var params = new URLSearchParams(location.search);
    var q = (params.get('q') || '').trim().toLowerCase();
    var cat = (location.hash || '#all').slice(1);
    if (CATS.indexOf(cat) < 0) cat = 'all';
    var tabs = $('#filters'), grid = $('#shop-grid'), count = $('#shop-count'), sortSel = $('#sort');
    function render() {
      tabs.innerHTML = CATS.map(function (c) {
        return '<button type="button" role="tab" aria-selected="' + (c === cat) + '" data-cat="' + c + '">' + c + '</button>';
      }).join('');
      var list = PRODUCTS.filter(function (p) {
        return (cat === 'all' || p.cat === cat) && (!q || (p.name + ' ' + p.sub + ' ' + p.cat).toLowerCase().indexOf(q) >= 0);
      });
      var s = sortSel ? sortSel.value : 'new';
      if (s === 'low') list = list.slice().sort(function (a, b) { return a.price - b.price; });
      if (s === 'high') list = list.slice().sort(function (a, b) { return b.price - a.price; });
      grid.innerHTML = list.length ? list.map(card).join('') : '<p class="empty">찾는 상품이 없어요.</p>';
      count.textContent = list.length + ' items' + (q ? ' · “' + q + '”' : '');
    }
    tabs.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-cat]'); if (!b) return;
      cat = b.getAttribute('data-cat'); history.replaceState(null, '', (q ? '?q=' + encodeURIComponent(q) : location.pathname) + '#' + cat); render();
    });
    window.addEventListener('hashchange', function () { var h = location.hash.slice(1); if (CATS.indexOf(h) >= 0) { cat = h; render(); } });
    if (sortSel) sortSel.addEventListener('change', render);
    render();
  }

  function product() {
    var p = byId(new URLSearchParams(location.search).get('id')) || PRODUCTS[0];
    document.title = p.name + ' — pale seraph';
    var gallery = [p.img, 'main-photo.jpg', 'prod-collar.jpg', PRODUCTS[(PRODUCTS.indexOf(p) + 3) % PRODUCTS.length].img];
    var state = { img: 0, color: 0, qty: 1 };
    var main = $('#pd-main-img'), countEl = $('#pd-count'), thumbs = $('#thumbs');
    $('#pd-name').textContent = p.name;
    $('#pd-sub').textContent = p.sub;
    $('#pd-price').innerHTML = won(p.price) + (p.was ? ' <s>' + won(p.was) + '</s>' : '');
    function draw() {
      main.src = IMG + gallery[state.img]; main.alt = p.name + ' 이미지 ' + (state.img + 1);
      countEl.textContent = (state.img + 1) + ' / ' + gallery.length;
      thumbs.innerHTML = gallery.map(function (g, i) {
        return '<button type="button" data-i="' + i + '" aria-label="이미지 ' + (i + 1) + '" aria-current="' + (i === state.img) + '"><img src="' + IMG + g + '" alt=""></button>';
      }).join('');
      $('#pd-color').textContent = p.colors[state.color];
      $('#opts').innerHTML = p.colors.map(function (c, i) {
        return '<button type="button" data-c="' + i + '" aria-pressed="' + (i === state.color) + '">' + esc(c) + '</button>';
      }).join('');
      $('#qty').textContent = state.qty;
      var add = $('#add');
      if (p.soldOut) { add.textContent = 'SOLD OUT — 재입고 예정'; add.disabled = true; add.style.opacity = '.5'; }
      else add.textContent = 'ADD TO CART — ' + won(p.price * state.qty);
    }
    thumbs.addEventListener('click', function (e) { var b = e.target.closest('button[data-i]'); if (b) { state.img = +b.getAttribute('data-i'); draw(); } });
    $('#opts').addEventListener('click', function (e) { var b = e.target.closest('button[data-c]'); if (b) { state.color = +b.getAttribute('data-c'); draw(); } });
    $('#dec').addEventListener('click', function () { state.qty = Math.max(1, state.qty - 1); draw(); });
    $('#inc').addEventListener('click', function () { state.qty = Math.min(20, state.qty + 1); draw(); });
    $('#wish').addEventListener('click', function () { var on = this.getAttribute('aria-pressed') !== 'true'; this.setAttribute('aria-pressed', on); });
    $('#add').addEventListener('click', function () {
      var c = readCart(), color = p.colors[state.color], found = null;
      c.forEach(function (l) { if (l.id === p.id && l.color === color) found = l; });
      if (found) found.qty += state.qty; else c.push({ id: p.id, color: color, qty: state.qty });
      writeCart(c);
      $('#toast').innerHTML = '장바구니에 담았어요. <a href="cart.html" style="text-decoration:underline">장바구니 보기</a>';
    });
    var others = PRODUCTS.filter(function (x) { return x.id !== p.id; });
    $('#also-grid').innerHTML = others.slice(0, 3).map(card).join('');
    draw();
  }

  function cart() {
    var box = $('#cart-lines'), sum = $('#cart-sum'), title = $('#cart-title');
    function draw() {
      var c = readCart().filter(function (l) { return byId(l.id); });
      title.textContent = 'Cart: ' + c.reduce(function (n, l) { return n + l.qty; }, 0);
      if (!c.length) {
        box.innerHTML = '<p class="cart-empty">장바구니가 비어 있어요.</p>';
        sum.hidden = true; $('#checkout').hidden = true; return;
      }
      sum.hidden = false; $('#checkout').hidden = false;
      box.innerHTML = c.map(function (l, i) {
        var p = byId(l.id);
        return '<div class="line"><img src="' + IMG + p.img + '" alt="' + esc(p.name) + '"><div class="line-body">' +
          '<div class="line-top"><a href="product.html?id=' + p.id + '">' + esc(p.name) + '</a><button type="button" data-rm="' + i + '" aria-label="' + esc(p.name) + ' 삭제">×</button></div>' +
          '<span class="line-opt">' + esc(l.color) + '</span>' +
          '<div class="line-bottom"><div class="stepper"><button type="button" data-dec="' + i + '" aria-label="수량 줄이기">−</button><span>' + l.qty + '</span><button type="button" data-inc="' + i + '" aria-label="수량 늘리기">+</button></div>' +
          '<span class="line-price">' + won(p.price * l.qty) + '</span></div></div></div>';
      }).join('');
      var subtotal = c.reduce(function (n, l) { return n + byId(l.id).price * l.qty; }, 0);
      $('#subtotal').textContent = won(subtotal);
      $('#total').textContent = won(subtotal);
    }
    box.addEventListener('click', function (e) {
      var c = readCart(), t = e.target.closest('button'); if (!t) return;
      if (t.hasAttribute('data-rm')) c.splice(+t.getAttribute('data-rm'), 1);
      if (t.hasAttribute('data-inc')) c[+t.getAttribute('data-inc')].qty++;
      if (t.hasAttribute('data-dec')) { var l = c[+t.getAttribute('data-dec')]; l.qty = Math.max(1, l.qty - 1); }
      writeCart(c); draw();
    });
    $('#checkout').addEventListener('click', function () { $('#checkout-note').textContent = '결제 연동 준비 중이에요. [결제 수단 안내]'; });
    draw();
  }

  document.addEventListener('DOMContentLoaded', function () {
    var page = document.body.getAttribute('data-page');
    chrome(page, page === 'home');
    ({ home: home, shop: shop, product: product, cart: cart })[page]();
  });
})();

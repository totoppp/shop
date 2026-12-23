"use strict";

/* =========================================================
   1. 데이터 - 나중에 데이터베이스 표로 옮길 부분
   ========================================================= */

// 상품 분류
const CATEGORIES = [
  { name: "꽃다발", desc: "마음을 전하는 날에", image: "img/product-01.jpg" },
  { name: "화분", desc: "오래 곁에 두는 초록", image: "img/product-07.jpg" },
  { name: "다육이", desc: "작고 손이 덜 가는", image: "img/product-09.jpg" }
];

// 상품 (featured: true 인 상품이 첫 화면에 나옵니다)
const PRODUCTS = [
  { id: 1, name: "핑크 장미 꽃다발", category: "꽃다발", price: 39000, stock: 20, image: "img/product-01.jpg", featured: true,
    desc: "진한 분홍 장미를 가득 모으고 초록 잎과 안개꽃을 곁들였어요.", care: "줄기 끝을 비스듬히 자르고 물을 매일 갈아주세요." },
  { id: 2, name: "노란 튤립 꽃다발", category: "꽃다발", price: 32000, stock: 25, image: "img/product-02.jpg", featured: false,
    desc: "노란 튤립만 가득 모은 다발이에요. 축하하는 날에 잘 어울려요.", care: "서늘한 곳에 두고 물은 화병의 3분의 1만 채우세요." },
  { id: 3, name: "흰 데이지 다발", category: "꽃다발", price: 24000, stock: 30, image: "img/product-03.jpg", featured: false,
    desc: "노란 꽃심이 또렷한 흰 데이지만 모은 가벼운 다발이에요.", care: "물에 잠기는 잎은 떼고 물을 매일 갈아주세요." },
  { id: 4, name: "파스텔 꽃다발", category: "꽃다발", price: 35000, stock: 15, image: "img/product-04.jpg", featured: true,
    desc: "연분홍과 크림색 꽃을 분홍 포장지와 리본으로 감쌌어요.", care: "포장을 풀어 줄기 끝을 자르고 물을 매일 갈아주세요." },
  { id: 5, name: "몬스테라 화분", category: "화분", price: 28000, stock: 18, image: "img/product-05.jpg", featured: true,
    desc: "갈라진 큰 잎이 매력인 식물이에요. 거실 한쪽에 두기 좋아요.", care: "밝은 그늘에 두고 겉흙이 마르면 물을 주세요." },
  { id: 6, name: "분홍 호접란 화분", category: "화분", price: 45000, stock: 10, image: "img/product-06.jpg", featured: false,
    desc: "나비를 닮은 분홍 꽃이 줄기를 따라 피는 난이에요. 개업이나 집들이 선물로 좋아요.", care: "직사광선을 피하고 화분 속이 마르면 물을 주세요." },
  { id: 7, name: "산세베리아 화분", category: "화분", price: 22000, stock: 24, image: "img/product-07.jpg", featured: false,
    desc: "노란 테두리를 두른 잎이 곧게 서요. 토분에 심어 드려요.", care: "물은 한 달에 한 번쯤, 흙이 완전히 마른 뒤 주세요." },
  { id: 8, name: "하월시아", category: "다육이", price: 9000, stock: 40, image: "img/product-08.jpg", featured: true,
    desc: "뾰족한 잎에 흰 줄무늬가 있는 작은 다육이에요.", care: "밝은 그늘에 두고 흙이 완전히 마르면 물을 주세요." },
  { id: 9, name: "미니 기둥 선인장", category: "다육이", price: 13000, stock: 28, image: "img/product-09.jpg", featured: false,
    desc: "푸른빛이 도는 작은 기둥 선인장을 토분에 담았어요.", care: "가시를 조심하고 흙이 바싹 마르면 물을 주세요." },
  { id: 10, name: "다육이 모둠 화분", category: "다육이", price: 26000, stock: 12, image: "img/product-10.jpg", featured: false,
    desc: "모양과 색이 다른 다육이를 넓은 토분 하나에 모아 심었어요.", care: "통풍이 잘되는 창가에 두고 물은 흙에만 주세요." }
];

// 회원 등급 (minSpent: 지금까지 결제한 금액, rate: 적립률 %) - 낮은 등급부터 순서대로
const GRADES = [
  { id: 1, name: "새싹", minSpent: 0, rate: 1 },
  { id: 2, name: "잎새", minSpent: 100000, rate: 3 },
  { id: 3, name: "꽃봉오리", minSpent: 300000, rate: 5 },
  { id: 4, name: "활짝", minSpent: 500000, rate: 7 }
];

const SIGNUP_POINTS = 3000;   // 가입 축하 포인트
const SLIDE_SECONDS = 6;      // 첫 화면 슬라이드 간격(초)

/* =========================================================
   2. 저장소 - 지금은 브라우저(localStorage)에 저장합니다.
      데이터베이스를 연결할 때 이 부분을 바꾸면 됩니다.
      표: users, orders, pointLogs, carts, sold, session
   ========================================================= */
const db = {
  prefix: "flowerday.",
  memory: {},   // 브라우저가 저장을 막았을 때 대신 쓰는 임시 공간
  get(table, empty) {
    try {
      const text = localStorage.getItem(this.prefix + table);
      if (text !== null) return JSON.parse(text);
    } catch (e) { /* 저장소를 못 쓰면 아래 임시 공간을 봅니다 */ }
    return table in this.memory ? JSON.parse(this.memory[table]) : empty;
  },
  set(table, value) {
    const text = JSON.stringify(value);
    try {
      localStorage.setItem(this.prefix + table, text);
      delete this.memory[table];
    } catch (e) {
      this.memory[table] = text;
    }
  }
};

/* =========================================================
   3. 도우미
   ========================================================= */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const won = (n) => n.toLocaleString("ko-KR") + "원";
const pt = (n) => n.toLocaleString("ko-KR") + "P";
const day = (iso) => new Date(iso).toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" });
// 사용자가 쓴 글자를 화면에 안전하게 넣기
const esc = (text) => String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const go = (path) => { location.hash = "#" + path; };

let toastTimer;
function toast(message, linkText, linkPath) {
  const box = $("#toast");
  box.innerHTML = `<span>${esc(message)}</span>` + (linkText ? `<a href="#${linkPath}">${linkText}</a>` : "");
  box.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove("is-on"), 4000);
}

/* =========================================================
   4. 회원, 등급, 포인트
   ========================================================= */
function currentUser() {
  const id = db.get("session", null);
  return db.get("users", []).find((u) => u.id === id) || null;
}
function saveUser(user) {
  db.set("users", db.get("users", []).map((u) => (u.id === user.id ? user : u)));
}
function gradeOf(spent) {
  return GRADES.filter((g) => spent >= g.minSpent).pop();
}
function addPointLog(userId, amount, memo) {
  const logs = db.get("pointLogs", []);
  logs.push({ id: logs.length + 1, userId, amount, memo, createdAt: new Date().toISOString() });
  db.set("pointLogs", logs);
}

// 비밀번호는 그대로 저장하지 않고 되돌릴 수 없는 값으로 바꿔 저장합니다
async function hashPassword(password, salt) {
  if (!window.crypto || !crypto.subtle) throw new Error("no-crypto");
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: 100000 }, key, 256);
  return [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
const randomText = (bytes) => [...crypto.getRandomValues(new Uint8Array(bytes))].map((b) => b.toString(16).padStart(2, "0")).join("");

async function signUp({ name, email, password }) {
  const salt = randomText(16);
  const passwordHash = await hashPassword(password, salt);
  const users = db.get("users", []);
  if (users.some((u) => u.email === email)) return null;
  const user = { id: Math.max(0, ...users.map((u) => u.id)) + 1, name, email, salt, passwordHash, points: SIGNUP_POINTS, totalSpent: 0, createdAt: new Date().toISOString() };
  db.set("users", [...users, user]);
  addPointLog(user.id, SIGNUP_POINTS, "회원가입 축하");
  startSession(user);
  return user;
}
async function logIn({ email, password }) {
  const user = db.get("users", []).find((u) => u.email === email);
  if (!user || (await hashPassword(password, user.salt)) !== user.passwordHash) return null;
  startSession(user);
  return user;
}
// 로그인하면 로그인 전에 담은 상품을 회원 장바구니로 옮깁니다
function startSession(user) {
  const guestCart = getCart();
  db.set("session", user.id);
  if (guestCart.length) {
    const cart = getCart();
    guestCart.forEach((g) => {
      const same = cart.find((c) => c.productId === g.productId);
      if (same) same.qty += g.qty; else cart.push(g);
    });
    saveCart(cart);
    const carts = db.get("carts", {});
    delete carts.guest;
    db.set("carts", carts);
  }
}

/* =========================================================
   5. 상품 재고와 장바구니
   ========================================================= */
const findProduct = (id) => PRODUCTS.find((p) => p.id === Number(id));
const stockOf = (p) => Math.max(0, p.stock - (db.get("sold", {})[p.id] || 0));
const cartKey = () => { const u = currentUser(); return u ? "user" + u.id : "guest"; };

function getCart() {
  return db.get("carts", {})[cartKey()] || [];
}
// 저장할 때마다 재고보다 많은 수량은 재고에 맞춥니다
function saveCart(cart) {
  const carts = db.get("carts", {});
  carts[cartKey()] = cart
    .filter((c) => findProduct(c.productId))
    .map((c) => ({ productId: c.productId, qty: Math.min(c.qty, stockOf(findProduct(c.productId))) }))
    .filter((c) => c.qty > 0);
  db.set("carts", carts);
}
function cartLines() {
  return getCart().map((c) => ({ product: findProduct(c.productId), qty: c.qty }));
}
const cartTotal = (lines) => lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);

function addToCart(id, qty) {
  const cart = getCart();
  const product = findProduct(id);
  const line = cart.find((c) => c.productId === id);
  const before = line ? line.qty : 0;
  const after = Math.min(before + qty, stockOf(product));
  if (line) line.qty = after; else cart.push({ productId: id, qty: after });
  saveCart(cart);
  renderHeader();
  if (after === before) toast("남은 수량을 모두 담았어요.", "장바구니 보기", "/cart");
  else if (after < before + qty) toast(`재고가 부족해 ${after - before}개만 담았어요.`, "장바구니 보기", "/cart");
  else toast("장바구니에 담았어요.", "장바구니 보기", "/cart");
}
function setCartQty(id, qty) {
  const stock = stockOf(findProduct(id));
  if (qty > stock) toast(`지금 살 수 있는 수량은 ${stock}개예요.`);
  saveCart(getCart().map((c) => (c.productId === id ? { ...c, qty: Math.max(1, Math.min(qty, stock)) } : c)));
}

/* =========================================================
   6. 체험 결제 - 실제 결제 없이 주문만 저장합니다
   ========================================================= */
function placeOrder(form, wantPoints) {
  const user = currentUser();
  const lines = cartLines();
  const total = cartTotal(lines);
  const usedPoints = Math.max(0, Math.min(wantPoints, user.points, total));
  const paid = total - usedPoints;
  const grade = gradeOf(user.totalSpent);
  const earned = Math.floor((paid * grade.rate) / 100);   // 포인트로 낸 금액은 적립하지 않습니다
  const now = new Date();
  const ymd = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, "0")).join("");
  const order = {
    id: ymd + "-" + randomText(3).toUpperCase(), userId: user.id, createdAt: now.toISOString(), status: "체험 결제 완료",
    items: lines.map((l) => ({ productId: l.product.id, name: l.product.name, price: l.product.price, qty: l.qty })),
    total, usedPoints, paid, rate: grade.rate, earned,
    receiver: form.receiver.trim(), phone: form.phone.trim(), address: form.address.trim(), card: form.card.trim()
  };
  db.set("orders", [...db.get("orders", []), order]);

  const sold = db.get("sold", {});
  lines.forEach((l) => { sold[l.product.id] = (sold[l.product.id] || 0) + l.qty; });
  db.set("sold", sold);

  if (usedPoints) addPointLog(user.id, -usedPoints, "주문에 사용");
  if (earned) addPointLog(user.id, earned, `주문 적립 ${grade.rate}%`);
  user.points += earned - usedPoints;
  user.totalSpent += paid;
  saveUser(user);
  saveCart([]);
  return order;
}

/* =========================================================
   7. 화면 그리기
   ========================================================= */
function renderHeader() {
  const user = currentUser();
  const count = getCart().reduce((n, c) => n + c.qty, 0);
  $("#accountLinks").innerHTML =
    (user
      ? `<a href="#/mypage">마이페이지</a><button class="link" type="button" data-action="logout">로그아웃</button>`
      : `<a href="#/login">로그인</a><a href="#/signup">회원가입</a>`) +
    `<a href="#/cart">장바구니<span class="badge">${count}</span></a>`;
}

function shopLink(cat, q) {
  const params = new URLSearchParams();
  if (cat) params.set("cat", cat);
  if (q) params.set("q", q);
  return "/shop" + (String(params) ? "?" + params : "");
}
function categoryLinks(current, q) {
  return ["", ...CATEGORIES.map((c) => c.name)].map((name) =>
    `<a href="#${shopLink(name, q)}"${name === current ? ' aria-current="true"' : ""}>${name || "전체"}</a>`).join("");
}
function productCard(p) {
  const out = stockOf(p) === 0;
  return `<li class="card${out ? " soldout" : ""}"><a href="#/product/${p.id}">
    <img src="${p.image}" alt="" width="800" height="800" loading="lazy">
    <h3>${p.name}</h3><p class="price">${won(p.price)}</p>${out ? '<p class="muted">품절</p>' : ""}</a></li>`;
}
function qtyBox(id, qty, max, name) {
  return `<div class="qty" data-qty="${id}">
    <button type="button" data-step="-1" aria-label="${name} 수량 줄이기"${qty <= 1 ? " disabled" : ""}>−</button>
    <input type="number" inputmode="numeric" min="1" max="${max}" value="${qty}" aria-label="${name} 수량">
    <button type="button" data-step="1" aria-label="${name} 수량 늘리기"${qty >= max ? " disabled" : ""}>+</button></div>`;
}

const views = {
  home() {
    $("#homeCategories").innerHTML = CATEGORIES.map((c) =>
      `<a class="cat" href="#${shopLink(c.name)}"><img src="${c.image}" alt="" width="800" height="800"><div><strong>${c.name}</strong><span>${c.desc}</span></div></a>`).join("");
    $("#homeProducts").innerHTML = PRODUCTS.filter((p) => p.featured).map(productCard).join("");
    const user = currentUser();
    const mine = user && gradeOf(user.totalSpent);
    $("#homeClub").innerHTML = `<div class="wrap"><div class="club-text">${user
      ? `<h2>${esc(user.name)}님은<br>${mine.name} 등급이에요</h2><p>결제할 때마다 ${mine.rate}%가 포인트로 쌓여요.</p><a class="btn" href="#/mypage">내 포인트 보기</a>`
      : `<h2>가입하면<br>${pt(SIGNUP_POINTS)}를 드려요</h2><p>꽃을 살수록 등급이 오르고, 쌓이는 포인트도 커져요.</p><a class="btn" href="#/signup">회원가입하기</a>`}
      </div><ul class="steps">${GRADES.map((g) =>
        `<li style="--rate:${g.rate}"${mine === g ? ' class="is-mine"' : ""}><b>${g.rate}%</b><strong>${g.name}</strong><span>${g.minSpent ? g.minSpent / 10000 + "만 원부터" : "가입하면"}</span></li>`).join("")}</ul></div>`;
  },

  shop(_, params) {
    const cat = CATEGORIES.some((c) => c.name === params.get("cat")) ? params.get("cat") : "";
    const q = (params.get("q") || "").trim();
    const plain = (s) => s.toLowerCase().replace(/\s/g, "");   // 띄어쓰기를 달리해도 찾도록
    const list = PRODUCTS.filter((p) => (!cat || p.category === cat) && plain(p.name + "|" + p.category + "|" + p.desc).includes(plain(q)));
    const title = q ? `'${q}' 검색 결과` : cat || "전체 상품";
    $("#shopTitle").textContent = title;
    $("#shopFilters").innerHTML = categoryLinks(cat, q);
    $("#shopCount").textContent = list.length ? `상품 ${list.length}개` : "";
    $("#shopProducts").innerHTML = list.map(productCard).join("");
    $("#shopEmpty").innerHTML = list.length ? "" : `<div class="empty"><p>찾는 상품이 없어요. 장미, 튤립, 선인장처럼 짧은 이름으로 찾아보세요.</p><a class="btn" href="#/shop">상품 모두 보기</a></div>`;
    return title;
  },

  product(id) {
    const p = findProduct(id);
    if (!p) { $("#view-product").innerHTML = `<h1 class="page-title">없는 상품이에요</h1><a class="btn" href="#/shop">상품 모두 보기</a>`; return "없는 상품"; }
    const stock = stockOf(p);
    const user = currentUser();
    const rate = (user ? gradeOf(user.totalSpent) : GRADES[0]).rate;
    $("#view-product").innerHTML = `<div class="detail">
      <img src="${p.image}" alt="${p.name} 사진" width="800" height="800">
      <div>
        <a class="muted" href="#${shopLink(p.category)}">${p.category}</a>
        <h1>${p.name}</h1><p class="price">${won(p.price)}</p>
        <p class="desc">${p.desc}</p>
        <dl class="facts"><dt>돌보기</dt><dd>${p.care}</dd>
          <dt>적립</dt><dd>1개에 ${pt(Math.floor(p.price * rate / 100))} (${rate}%)</dd>
          <dt>재고</dt><dd>${stock ? stock + "개" : "품절"}</dd></dl>
        <div class="buy">${stock ? qtyBox(p.id, 1, stock, p.name) : ""}
          <button class="btn" type="button" data-action="add" data-id="${p.id}"${stock ? "" : " disabled"}>${stock ? "장바구니에 담기" : "품절"}</button></div>
      </div></div>`;
    return p.name;
  },

  cart() {
    saveCart(getCart());
    const lines = cartLines();
    if (!lines.length) {
      $("#cartBody").innerHTML = `<div class="empty"><p>아직 담은 꽃이 없어요.</p><a class="btn" href="#/shop">꽃 고르러 가기</a></div>`;
      return "장바구니";
    }
    const total = cartTotal(lines);
    const user = currentUser();
    $("#cartBody").innerHTML = `<div class="split"><ul>${lines.map(({ product: p, qty }) =>
      `<li class="cart-item"><a href="#/product/${p.id}" tabindex="-1" aria-hidden="true"><img src="${p.image}" alt="" width="800" height="800"></a>
        <div><h2><a href="#/product/${p.id}">${p.name}</a></h2><p class="muted">1개 ${won(p.price)}</p>
          <div class="cart-tools">${qtyBox(p.id, qty, stockOf(p), p.name)}<button class="link" type="button" data-action="remove" data-id="${p.id}" aria-label="${p.name} 삭제">삭제</button></div></div>
        <p class="price">${won(p.price * qty)}</p></li>`).join("")}</ul>
      <aside class="summary"><dl class="rows">
        <div><dt>상품 수량</dt><dd>${lines.reduce((n, l) => n + l.qty, 0)}개</dd></div>
        <div class="total"><dt>합계</dt><dd id="cartTotal">${won(total)}</dd></div></dl>
        <a class="btn btn-wide" href="#/checkout">${user ? "체험 결제하러 가기" : "로그인하고 결제하기"}</a></aside></div>`;
    return "장바구니";
  },

  checkout() {
    const user = currentUser();
    saveCart(getCart());
    if (!getCart().length) return { redirect: "/cart" };
    if (!user) { afterLogin = "/checkout"; return { redirect: "/login" }; }
    const form = $("#checkoutForm");
    form.reset();
    form.elements.receiver.value = user.name;
    const lines = cartLines();
    $("#checkoutSummary").innerHTML = `<h2 class="sub">주문 상품</h2><dl class="rows">
      ${lines.map((l) => `<div><dt>${l.product.name} ${l.qty}개</dt><dd>${won(l.product.price * l.qty)}</dd></div>`).join("")}</dl>
      <label class="field" for="pointInput" style="margin:18px 0 0">포인트 사용</label>
      <div class="point-use"><input id="pointInput" type="number" inputmode="numeric" min="0" step="1" value="0"><button type="button" data-action="all-points">모두 사용</button></div>
      <p class="muted">가진 포인트 ${pt(user.points)}</p>
      <dl class="rows" id="payRows"></dl>
      <button class="btn btn-wide" type="submit">체험 결제하기</button>`;
    renderPayRows();
    return "체험 결제";
  },

  order(id) {
    const user = currentUser();
    const order = user && db.get("orders", []).find((o) => o.id === id && o.userId === user.id);
    if (!order) return { redirect: user ? "/mypage" : "/login" };
    const grade = gradeOf(user.totalSpent);
    $("#view-order").innerHTML = `<div class="receipt"><h1 class="page-title">주문을 남겼어요</h1>
      <p>체험 결제라 실제로 돈이 나가지 않았어요.${order.id === upgradedOrder ? ` <strong>축하해요, 이제 ${grade.name} 등급이에요. 다음 주문부터 ${grade.rate}% 적립됩니다.</strong>` : ""}</p>
      <div class="summary">${orderRows(order)}</div>
      <div class="actions"><a class="btn" href="#/mypage">주문 내역 보기</a><a class="btn btn-line" href="#/shop">꽃 더 보기</a></div></div>`;
    return "주문 완료";
  },

  login() { return currentUser() ? { redirect: "/mypage" } : "로그인"; },

  signup() {
    if (currentUser()) return { redirect: "/mypage" };
    $("#signupNote").textContent = `가입하면 바로 쓸 수 있는 ${pt(SIGNUP_POINTS)}를 드려요.`;
    return "회원가입";
  },

  mypage() {
    const user = currentUser();
    if (!user) { afterLogin = "/mypage"; return { redirect: "/login" }; }
    const grade = gradeOf(user.totalSpent);
    const next = GRADES[GRADES.indexOf(grade) + 1];
    const percent = next ? Math.floor((user.totalSpent - grade.minSpent) / (next.minSpent - grade.minSpent) * 100) : 100;
    const orders = db.get("orders", []).filter((o) => o.userId === user.id).reverse();
    const logs = db.get("pointLogs", []).filter((l) => l.userId === user.id).reverse();
    $("#view-mypage").innerHTML = `<h1 class="page-title">${esc(user.name)}님의 마이페이지</h1>
      <div class="member">
        <div><h2 class="sub" style="margin:0">회원 등급</h2><p class="big">${grade.name} <span class="muted">${grade.rate}% 적립</span></p>
          <div class="bar" aria-hidden="true"><i style="width:${percent}%"></i></div>
          <p>${next ? `${won(next.minSpent - user.totalSpent)} 더 결제하면 ${next.name} 등급이에요.` : "가장 높은 등급이에요."}</p>
          <p class="muted">지금까지 결제한 금액 ${won(user.totalSpent)}</p></div>
        <div class="points"><h2 class="sub" style="margin:0">포인트</h2><p class="big">${pt(user.points)}</p><p>결제할 때 1P를 1원처럼 쓸 수 있어요.</p></div>
      </div>
      <div class="my-cols">
        <div><h2 class="sub">주문 내역</h2>${orders.length
          ? orders.map((o) => `<details class="order"><summary><strong>${o.items[0].name}${o.items.length > 1 ? ` 외 ${o.items.length - 1}건` : ""}</strong><span class="muted">${day(o.createdAt)}, ${won(o.paid)}</span></summary>${orderRows(o)}</details>`).join("")
          : `<div class="empty"><p>아직 주문한 꽃이 없어요.</p><a class="btn" href="#/shop">꽃 고르러 가기</a></div>`}</div>
        <div><h2 class="sub">포인트 내역</h2><ul class="history">${logs.map((l) =>
          `<li><div>${l.memo}<div class="muted">${day(l.createdAt)}</div></div><b class="${l.amount > 0 ? "plus" : ""}">${l.amount > 0 ? "+" : ""}${pt(l.amount)}</b></li>`).join("")}</ul>
          <p class="muted" style="margin-top:28px">${esc(user.email)}<br><button class="link" style="padding:0" type="button" data-action="logout">로그아웃</button></p></div>
      </div>`;
    return "마이페이지";
  }
};

function orderRows(o) {
  return `<dl class="rows"><div><dt>주문 번호</dt><dd>${o.id}</dd></div><div><dt>상태</dt><dd>${o.status}</dd></div>
    ${o.items.map((i) => `<div><dt>${i.name} ${i.qty}개</dt><dd>${won(i.price * i.qty)}</dd></div>`).join("")}
    <div><dt>포인트 사용</dt><dd>${o.usedPoints ? "-" : ""}${pt(o.usedPoints)}</dd></div>
    <div><dt>받는 분</dt><dd>${esc(o.receiver)}, ${esc(o.phone)}</dd></div><div><dt>주소</dt><dd>${esc(o.address)}</dd></div>
    ${o.card ? `<div><dt>카드 문구</dt><dd>${esc(o.card)}</dd></div>` : ""}
    <div><dt>적립 포인트 (${o.rate}%)</dt><dd>+${pt(o.earned)}</dd></div>
    <div class="total"><dt>결제 금액</dt><dd>${won(o.paid)}</dd></div></dl>`;
}

function renderPayRows() {
  const user = currentUser();
  const total = cartTotal(cartLines());
  const max = Math.min(user.points, total);
  const input = $("#pointInput");
  const use = Math.max(0, Math.min(Math.floor(Number(input.value)) || 0, max));
  if (input.value !== "" && Number(input.value) !== use) input.value = use;   // 가진 포인트보다 많이 쓰면 맞춰 줍니다
  const rate = gradeOf(user.totalSpent).rate;
  $("#payRows").innerHTML = `<div class="total"><dt>결제 금액</dt><dd>${won(total - use)}</dd></div>
    <div><dt>적립 예정 (${rate}%)</dt><dd>+${pt(Math.floor((total - use) * rate / 100))}</dd></div>`;
}

/* =========================================================
   8. 화면 이동 - 주소의 # 뒷부분으로 화면을 바꿉니다
   ========================================================= */
let afterLogin = "/mypage";   // 로그인한 뒤 돌아갈 화면
let upgradedOrder = null;     // 등급이 오른 주문 번호
let firstLoad = true;

function route() {
  const [path, query = ""] = location.hash.replace(/^#/, "").split("?");
  const [, page = "", id = ""] = path.split("/");
  const name = page === "" ? "home" : Object.hasOwn(views, page) ? page : "home";
  const params = new URLSearchParams(query);
  const title = views[name](decodeURIComponent(id), params);
  if (title && title.redirect) { location.replace("#" + title.redirect); return; }

  $$(".view").forEach((v) => { v.hidden = v.id !== "view-" + name; });
  $$(".error").forEach((e) => { e.textContent = ""; });
  document.title = title ? `${title} | 꽃과 하루` : "꽃과 하루";
  $("#navLinks").innerHTML = categoryLinks(name === "shop" && !params.get("q") ? params.get("cat") || "" : null);
  $("#searchInput").value = name === "shop" ? params.get("q") || "" : "";
  renderHeader();
  $("#toast").classList.remove("is-on");
  if (!firstLoad) { window.scrollTo(0, 0); $("#main").focus({ preventScroll: true }); }
  firstLoad = false;
}
window.addEventListener("hashchange", route);

/* =========================================================
   9. 누르기와 입력
   ========================================================= */
$("#skipLink").addEventListener("click", (e) => { e.preventDefault(); $("#main").focus(); });

$("#searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  go(shopLink("", $("#searchInput").value.trim()));
});

// 장바구니 수량이 바뀌면 다시 그리고, 누르던 버튼에 초점을 돌려줍니다
function changeQty(box, qty, focusSelector) {
  const id = Number(box.dataset.qty);
  const input = $("input", box);
  const max = Number(input.max);
  qty = Math.floor(qty) || 1;
  if (box.closest("#view-cart")) {
    setCartQty(id, qty);
    views.cart();
    renderHeader();
    const target = $(`#cartBody [data-qty="${id}"] ${focusSelector}`);
    if (target) (target.disabled ? $(`#cartBody [data-qty="${id}"] input`) : target).focus();
  } else {
    if (qty > max) toast(`지금 살 수 있는 수량은 ${max}개예요.`);
    qty = Math.max(1, Math.min(qty, max));
    input.value = qty;
    $('[data-step="-1"]', box).disabled = qty <= 1;
    $('[data-step="1"]', box).disabled = qty >= max;
  }
}

document.addEventListener("click", (e) => {
  const step = e.target.closest("[data-step]");
  if (step) {
    const box = step.closest(".qty");
    changeQty(box, Number($("input", box).value) + Number(step.dataset.step), `[data-step="${step.dataset.step}"]`);
    return;
  }
  const button = e.target.closest("[data-action]");
  if (!button) return;
  const id = Number(button.dataset.id);
  if (button.dataset.action === "add") addToCart(id, Number($("#view-product .qty input").value) || 1);
  if (button.dataset.action === "remove") {
    saveCart(getCart().filter((c) => c.productId !== id));
    views.cart();
    renderHeader();
    toast(`${findProduct(id).name} 상품을 삭제했어요.`);
    $("#main").focus({ preventScroll: true });
  }
  if (button.dataset.action === "all-points") {
    $("#pointInput").value = currentUser().points;
    renderPayRows();
  }
  if (button.dataset.action === "logout") {
    db.set("session", null);
    afterLogin = "/mypage";
    if (location.hash === "#/" || location.hash === "") route(); else go("/");
    toast("로그아웃했어요.");
  }
});

document.addEventListener("change", (e) => {
  const box = e.target.closest(".qty");
  if (box) changeQty(box, Number(e.target.value), "input");
});
document.addEventListener("input", (e) => {
  if (e.target.id === "pointInput") renderPayRows();
});

// 회원가입과 로그인
function handleAuth(form, action, check) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    data.email = data.email.trim().toLowerCase();
    const error = $(".error", form);
    const button = $("[type=submit]", form);
    error.textContent = check ? check(data) : "";
    if (error.textContent) return;
    button.disabled = true;
    try {
      const user = await action(data);
      if (!user) { error.textContent = form.dataset.fail; return; }
      form.reset();
      const target = afterLogin;
      afterLogin = "/mypage";
      go(target);
      setTimeout(() => toast(form.id === "signupForm" ? `가입을 축하해요. ${pt(SIGNUP_POINTS)}를 드렸어요.` : `${user.name}님, 반가워요.`), 50);
    } catch (err) {
      error.textContent = "이 주소에서는 비밀번호를 안전하게 처리할 수 없어요. https:// 로 시작하는 주소로 열어 주세요.";
    } finally {
      button.disabled = false;
    }
  });
}
$("#signupForm").dataset.fail = "이미 가입한 이메일이에요. 로그인해 주세요.";
$("#loginForm").dataset.fail = "이메일이나 비밀번호가 맞지 않아요. 다시 확인해 주세요.";
handleAuth($("#signupForm"), (d) => signUp({ ...d, name: d.name.trim() }), (d) =>
  !d.name.trim() ? "이름을 써 주세요." : d.password !== d.password2 ? "비밀번호 두 개가 서로 달라요. 다시 써 주세요." : "");
handleAuth($("#loginForm"), logIn);

// 체험 결제
$("#checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!currentUser()) { route(); return; }
  // 다른 창에서 재고나 장바구니가 바뀌었는지 한 번 더 확인합니다
  const before = JSON.stringify(getCart());
  saveCart(getCart());
  if (!getCart().length || JSON.stringify(getCart()) !== before) {
    go("/cart");
    setTimeout(() => toast("재고가 바뀌어 수량을 맞췄어요. 장바구니를 확인해 주세요."), 50);
    return;
  }
  const oldGrade = gradeOf(currentUser().totalSpent);
  const order = placeOrder(Object.fromEntries(new FormData(e.target)), Math.floor(Number($("#pointInput").value)) || 0);
  upgradedOrder = gradeOf(currentUser().totalSpent) !== oldGrade ? order.id : null;
  location.replace("#/order/" + order.id);   // 뒤로 가기로 결제 화면에 돌아오지 않게 합니다
});

/* =========================================================
   10. 첫 화면 슬라이드 - 6초마다 다음 사진으로
   ========================================================= */
(function slider() {
  const slides = $$(".slide");
  const buttons = $$("[data-slide]");
  const pause = $("#heroPause");
  let now = 0, timer = null, paused = false;

  function show(i) {
    now = (i + slides.length) % slides.length;
    slides.forEach((s, n) => s.classList.toggle("is-on", n === now));
    buttons.forEach((b, n) => (n === now ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")));
  }
  function start() {
    clearInterval(timer);
    if (!paused) timer = setInterval(() => show(now + 1), SLIDE_SECONDS * 1000);
  }
  buttons.forEach((b, n) => b.addEventListener("click", () => { show(n); start(); }));
  pause.addEventListener("click", () => {
    paused = !paused;
    pause.classList.toggle("is-paused", paused);
    pause.setAttribute("aria-label", paused ? "슬라이드 다시 움직이기" : "슬라이드 멈추기");
    start();
  });
  show(0);
  start();
})();

route();

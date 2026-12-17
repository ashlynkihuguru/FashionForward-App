// Controller: Studio and Lookbook behavior, plus loading the product data
import {
  SKINS,
  byId,
  money,
  esc,
  totalOf,
  getLooks,
  setLooks,
  getProducts,
  setProducts,
} from "./data.js";
import { avatarSVG, previewSVG } from "./avatar.js";

/* ---------- Studio ---------- */
function initStudio() {
  const $ = (id) => document.getElementById(id);
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const st = { skin: SKINS[3][1], items: {} };
  let cat = "top",
    last = null,
    shown = 0,
    fx = { tiles: true, info: false, slot: null, pop: null };
  $("skins").innerHTML = SKINS.map(
    ([n, c]) =>
      `<button class="sw" data-skin="${c}" aria-label="${n}" title="${n}" style="background:${c}"></button>`,
  ).join("");
  function countTo(to) {
    const from = shown;
    shown = to;
    if (reduce || from === to) {
      $("total").textContent = money(to);
      return;
    }
    const t0 = performance.now();
    (function step(t) {
      const k = Math.min(1, (t - t0) / 350);
      $("total").textContent = money(from + (to - from) * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
  function draw() {
    $("avatar").innerHTML = avatarSVG(st, 170, fx.slot);
    countTo(totalOf(st.items));
    document
      .querySelectorAll("#tools button")
      .forEach((b) => b.setAttribute("aria-pressed", b.dataset.cat === cat));
    document
      .querySelectorAll("[data-skin]")
      .forEach((b) => b.setAttribute("aria-pressed", b.dataset.skin === st.skin));
    $("skinName").textContent = SKINS.find((s) => s[1] === st.skin)[0];
    $("tiles").innerHTML = getProducts()
      .filter((p) => p.category === cat)
      .map(
        (p, i) =>
          `<button class="tile${fx.tiles ? " in" : ""}${fx.pop === p.id ? " pop" : ""}" style="--i:${i}" data-id="${p.id}" aria-pressed="${st.items[p.slot] === p.id}">${previewSVG(p)}<strong>${p.name}</strong><span>${p.brand} &middot; ${money(p.price)}</span></button>`,
      )
      .join("");
    const p = last && byId(last);
    $("info").innerHTML =
      `<div class="eyebrow">Selected piece</div><div class="${fx.info ? "slide" : ""}">` +
      (p
        ? `<h3>${p.name}</h3><p>${p.brand} &middot; ${money(p.price)}</p><a class="pill" href="${p.url}" target="_blank" rel="noopener">&#8599; Visit site</a>`
        : "<p>Click an item to dress your avatar.</p>") +
      "</div>";
    fx = { tiles: false, info: false, slot: null, pop: null };
  }
  $("tools").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) {
      cat = b.dataset.cat;
      fx.tiles = true;
      draw();
    }
  });
  $("tiles").addEventListener("click", (e) => {
    const b = e.target.closest(".tile");
    if (!b) return;
    const id = b.dataset.id,
      p = byId(id);
    if (st.items[p.slot] === id) {
      delete st.items[p.slot];
      last = null;
    } // click again to remove
    else {
      st.items[p.slot] = id;
      last = id;
      fx.slot = p.slot;
      fx.pop = id;
    }
    fx.info = true;
    draw();
  });
  $("skins").addEventListener("click", (e) => {
    const b = e.target.closest("[data-skin]");
    if (b) {
      st.skin = b.dataset.skin;
      draw();
    }
  });
  $("saveBtn").addEventListener("click", () => {
    if (!Object.keys(st.items).length) {
      $("msg").textContent = "Add at least one item before saving.";
      return;
    }
    $("msg").textContent = "";
    const name = $("lookName").value.trim() || "Untitled look",
      looks = getLooks();
    looks.push({ name, skin: st.skin, items: { ...st.items }, date: Date.now() });
    if (!setLooks(looks)) {
      $("msg").textContent = "Could not save: browser storage is unavailable.";
      return;
    }
    $("savedImg").innerHTML = avatarSVG(st, 110);
    $("savedName").textContent = name;
    $("saved").showModal();
    $("continueBtn").focus();
  });
  $("continueBtn").addEventListener("click", () => {
    $("saved").close();
    $("lookName").value = "";
    $("lookName").focus();
  });
  $("saved").addEventListener("click", (e) => {
    if (e.target === $("saved")) $("saved").close();
  });
  draw();
}

/* ---------- Lookbook ---------- */
function initLookbook() {
  const el = document.getElementById("looks");
  function render() {
    const looks = getLooks();
    if (!looks.length) {
      el.innerHTML =
        '<p class="empty">No looks saved yet. <a href="studio.html">Go to the Studio</a> to make your first one.</p>';
      return;
    }
    el.innerHTML = looks
      .map(
        (l, i) =>
          `<article class="card"><div class="hand">${i + 1}</div><div class="art">${avatarSVG(l, 90)}</div><div class="hand">${esc(l.name)}</div><p><strong>${money(totalOf(l.items))}</strong></p><button class="btn" data-del="${i}">Delete</button></article>`,
      )
      .join("");
  }
  el.addEventListener("click", (e) => {
    const b = e.target.closest("[data-del]");
    if (!b) return;
    const looks = getLooks();
    looks.splice(+b.dataset.del, 1);
    setLooks(looks);
    render();
  });
  render();
}

async function loadProducts() {
  try {
    const res = await fetch("data/products.json");
    if (!res.ok) throw new Error(res.status);
    setProducts(await res.json());
    if (document.getElementById("tiles")) initStudio();
    if (document.getElementById("looks")) initLookbook();
  } catch (err) {
    document.body.insertAdjacentHTML(
      "afterbegin",
      '<p class="error">Could not load data/products.json. Open the site with VS Code Live Server or GitHub Pages instead of double-clicking the file.</p>',
    );
  }
}

loadProducts();

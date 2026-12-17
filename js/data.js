// Model: shared data and helpers (products, skin tones, saved looks)
export const LS = "ff_looks_v2";
export const SKINS = [
  ["Porcelain", "#F7E1D3"],
  ["Fair", "#EFC9AA"],
  ["Beige", "#E0B08A"],
  ["Caramel", "#C58C5E"],
  ["Bronze", "#A5693F"],
  ["Cocoa", "#7A4A2E"],
  ["Espresso", "#4A2B1C"],
];
// Drawing order of the layers, back to front
export const ORDER = ["bottom", "top", "shoes", "necklace", "bracelet", "bag", "eyewear"];
let products = [];
export const getProducts = () => products;
export const setProducts = (list) => {
  products = list;
};
export const byId = (id) => products.find((p) => p.id === id);
export const money = (n) => "$" + n.toFixed(2);
export const esc = (s) =>
  s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
export const totalOf = (items) =>
  Object.values(items).reduce((a, id) => a + ((byId(id) || {}).price || 0), 0);
export function getLooks() {
  try {
    const v = JSON.parse(localStorage.getItem(LS));
    return Array.isArray(v) ? v : [];
  } catch (e) {
    return [];
  }
}
export function setLooks(a) {
  try {
    localStorage.setItem(LS, JSON.stringify(a));
    return true;
  } catch (e) {
    return false;
  }
}

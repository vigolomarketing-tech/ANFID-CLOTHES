"use strict";

/* Editá esta sección para publicar prendas, precios y contactos reales.
   Las fotos y los precios iniciales son ilustrativos, conservados como catálogo de muestra. */
const CONFIG = {
  whatsapp: "5491128074105", // Referencia de la versión anterior; confirmar con Fido.
  instagram: "anfid.clothes",
  tiktok: "anfid.clothes",
  contactoConfirmado: false,
  catalogoDemo: true,
  productos: [
    { id:"buzo-oversize", nombre:"Buzo Oversize", precio:40000, categoria:"Buzos y camperas", imagen:"assets/buzo.webp", talles:["S","M","L","XL","XXL"] },
    { id:"remera-boxy", nombre:"Remera Boxy", precio:18000, categoria:"Remeras", imagen:"assets/remera.webp", talles:["S","M","L","XL","XXL"] },
    { id:"campera-zip", nombre:"Campera Zip", precio:65000, categoria:"Buzos y camperas", imagen:"assets/campera.webp", talles:["S","M","L","XL","XXL"] },
    { id:"jogger-cargo", nombre:"Jogger Cargo", precio:32000, categoria:"Pantalones", imagen:"assets/jogger.webp", talles:["S","M","L","XL","XXL"] },
    { id:"boxer-pack", nombre:"Pack Boxer x3", precio:12000, categoria:"Accesorios", imagen:"assets/boxer.webp", talles:["S","M","L","XL","XXL"] },
    { id:"gorra-visera", nombre:"Gorra Visera", precio:14000, categoria:"Accesorios", imagen:"assets/gorra.webp", talles:[] },
    { id:"chaleco", nombre:"Chaleco", precio:38000, categoria:"Buzos y camperas", imagen:"assets/chaleco.webp", talles:["S","M","L","XL","XXL"] },
    { id:"medias-pack", nombre:"Pack Medias x3", precio:8000, categoria:"Accesorios", imagen:"assets/medias.webp", talles:[] }
  ]
};

const $ = (selector) => document.querySelector(selector);
const money = new Intl.NumberFormat("es-AR", { style:"currency", currency:"ARS", minimumFractionDigits:0, maximumFractionDigits:0 });
const normal = (value) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const wa = (text) => "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(text);
const generalMessage = "¡Hola! Vi la web de ANFID Clothes y quiero consultar por la colección.";
const consultation = (product, size="") => "¡Hola! Vi la web de ANFID Clothes y me interesa " + product.nombre + (size ? " en talle " + size : "") + ". ¿Me confirmás precio y disponibilidad?";
const priceText = (product) => typeof product.precio === "number" ? money.format(product.precio) : "Precio a consultar";

function externalLink(element, url) {
  element.href = url;
  element.target = "_blank";
  element.rel = "noopener noreferrer";
  if (!CONFIG.contactoConfirmado) element.title = "Contacto de referencia: pendiente de confirmar";
}

externalLink($("#header-social"), "https://www.instagram.com/" + CONFIG.instagram + "/");
externalLink($("#contact-ig"), "https://www.instagram.com/" + CONFIG.instagram + "/");
externalLink($("#contact-tt"), "https://www.tiktok.com/@" + CONFIG.tiktok);
externalLink($("#contact-wa"), wa(generalMessage));
$("#contact-note").hidden = CONFIG.contactoConfirmado;
$("#demo-note").hidden = !CONFIG.catalogoDemo;
$("#year").textContent = new Date().getFullYear();

let selectedCategory = "Todos";
let currentProduct = null;
let lastFocused = null;
const categories = ["Todos", ...new Set(CONFIG.productos.map(p => p.categoria))];
const dialog = $("#product-dialog");
const filters = $("#filters");
const search = $("#search");
const sort = $("#sort");

function renderFilters(){
  filters.replaceChildren(...categories.map(category => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = category;
    button.setAttribute("aria-pressed", String(category === selectedCategory));
    button.addEventListener("click", () => {
      selectedCategory = category;
      [...filters.children].forEach(b => b.setAttribute("aria-pressed", String(b.textContent === selectedCategory)));
      renderProducts();
    });
    return button;
  }));
}

function node(tag, className, text) {
  const el = document.createElement(tag);
  if(className) el.className = className;
  if(text !== undefined) el.textContent = text;
  return el;
}

function productCard(product) {
  const card = node("article", "product");
  const visual = node("button", "product-visual");
  visual.type = "button";
  visual.setAttribute("aria-label", "Ver detalles de " + product.nombre);
  visual.addEventListener("click", () => openProduct(product, visual));
  const img = node("img");
  img.src = product.imagen;
  img.alt = product.nombre + (CONFIG.catalogoDemo ? " (imagen de referencia)" : "");
  img.width = 500; img.height = 500; img.loading = "lazy"; img.decoding = "async";
  const plus = node("span", "product-open", "+");
  plus.setAttribute("aria-hidden", "true");
  visual.append(img, plus);
  const info = node("div", "product-info");
  info.append(node("p","product-category",product.categoria), node("h3","product-name",product.nombre), node("p","product-price",priceText(product)));
  const consult = node("a", "product-consult", "Consultar ↗");
  consult.setAttribute("aria-label", "Consultar por WhatsApp sobre " + product.nombre);
  externalLink(consult, wa(consultation(product)));
  card.append(visual, info, consult);
  return card;
}

function renderProducts() {
  const query = normal(search.value.trim());
  const filtered = CONFIG.productos.filter(p => (selectedCategory === "Todos" || p.categoria === selectedCategory) && normal(p.nombre + " " + p.categoria + " " + (p.marca || "")).includes(query));
  const value = sort.value;
  if (value === "asc") filtered.sort((a,b)=>(a.precio ?? Infinity)-(b.precio ?? Infinity));
  if (value === "desc") filtered.sort((a,b)=>(b.precio ?? -Infinity)-(a.precio ?? -Infinity));
  if (value === "name") filtered.sort((a,b)=>a.nombre.localeCompare(b.nombre,"es-AR"));
  $("#products").replaceChildren(...filtered.map(productCard));
  $("#count").textContent = filtered.length + (filtered.length === 1 ? " prenda" : " prendas");
  $("#empty").hidden = filtered.length > 0;
}

function updateDetailLink() {
  if (!currentProduct) return;
  externalLink($("#detail-wa"), wa(consultation(currentProduct, $("#size").value)));
}

function openProduct(product, trigger) {
  currentProduct = product;
  lastFocused = trigger;
  const img = $("#detail-image");
  img.src = product.imagen;
  img.alt = product.nombre + (CONFIG.catalogoDemo ? " (imagen de referencia)" : "");
  $("#detail-name").textContent = product.nombre;
  $("#detail-price").textContent = priceText(product);
  $("#detail-category").textContent = product.categoria;
  $("#detail-note").textContent = CONFIG.catalogoDemo ? "Producto ilustrativo · Precio de referencia" : "Consultá por disponibilidad";
  $("#detail-caption").textContent = CONFIG.contactoConfirmado ? "Confirmá disponibilidad y detalles con nosotros antes de comprar." : "Confirmá disponibilidad y detalles antes de comprar. Contacto de referencia.";
  const size = $("#size");
  size.replaceChildren(new Option("A consultar", ""), ...product.talles.map(t => new Option(t,t)));
  size.hidden = product.talles.length === 0;
  $("#size-label").hidden = size.hidden;
  updateDetailLink();
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open","");
  $("#close-dialog").focus();
}

function closeProduct() {
  if (typeof dialog.close === "function") dialog.close();
  else {
    dialog.removeAttribute("open");
    lastFocused?.focus();
    currentProduct = null;
  }
}

$("#close-dialog").addEventListener("click", closeProduct);
dialog.addEventListener("click", e => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeProduct();
  }
});
dialog.addEventListener("close", () => { lastFocused?.focus(); currentProduct = null; });
$("#size").addEventListener("change", updateDetailLink);

search.addEventListener("input", renderProducts);
sort.addEventListener("change", renderProducts);
$("#reset").addEventListener("click", () => {
  selectedCategory = "Todos"; search.value = ""; sort.value = "featured";
  renderFilters(); renderProducts(); search.focus();
});
renderFilters();
renderProducts();

const menu = $("#menu-toggle");
const nav = $("#main-nav");
function toggleMenu(open) {
  nav.classList.toggle("open",open);
  menu.setAttribute("aria-expanded",String(open));
  menu.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
}
menu.addEventListener("click",() => toggleMenu(menu.getAttribute("aria-expanded") !== "true"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => toggleMenu(false)));
document.addEventListener("keydown", e => { if(e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {toggleMenu(false);menu.focus();} });

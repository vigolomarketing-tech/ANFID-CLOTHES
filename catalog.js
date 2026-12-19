"use strict";

/* Datos de contacto: actualizar cuando se confirme el canal de ventas. */
const CONFIG = {
  whatsapp: "5491128074105",
  instagram: "",
  contactoConfirmado: true
};

const $ = selector => document.querySelector(selector);
const normal = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const wa = text => "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(text);
const fullName = product => product.marca === "Marca a confirmar" ? product.nombre : product.marca + " · " + product.nombre;
const baseBrand = product => product.marca.split(" / ")[0];
const priceLabel = value => new Intl.NumberFormat("es-AR", {style:"currency",currency:"ARS",maximumFractionDigits:0}).format(value);
const hasPrice = p => Number.isFinite(p.precio) && p.precio > 0;
const generalMessage = "¡Hola! Vi la web de ANFID Clothes y quiero consultar por la colección.";
const consultation = (p, size="") => "¡Hola! Me interesa " + fullName(p) + " (" + p.color + ", código " + p.id + ")" + (size ? " en talle " + size : "") + (hasPrice(p) ? " a " + priceLabel(p.precio) : "") + ". ¿Me confirmás disponibilidad y detalles?";

function externalLink(element, url) {
  element.href = url;
  element.target = "_blank";
  element.rel = "noopener noreferrer";
  if (!CONFIG.contactoConfirmado) element.title = "Contacto de referencia: pendiente de confirmar";
}
if (CONFIG.instagram) {
  externalLink($("#header-social"), "https://www.instagram.com/" + CONFIG.instagram + "/");
  externalLink($("#contact-ig"), "https://www.instagram.com/" + CONFIG.instagram + "/");
  $("#header-social").hidden = false;
  $("#contact-ig").hidden = false;
  $("#social-links").hidden = false;
}
externalLink($("#contact-wa"), wa(generalMessage));
$("#contact-note").hidden = CONFIG.contactoConfirmado;
if (!CONFIG.contactoConfirmado) $("#catalog-note").textContent = "Contacto de referencia · Consultá por talles";
$("#year").textContent = new Date().getFullYear();

const dialog = $("#product-dialog");
const filters = $("#filters");
const search = $("#search");
const sort = $("#sort");
const brand = $("#brand");
const categories = ["Todos", "Remeras", "Hoodies", "Buzos", "Pantalones", "Bermudas", "Ojotas"].filter(c => c === "Todos" || PRODUCTS.some(p => p.categoria === c));
const brands = [...new Set(PRODUCTS.map(baseBrand))].sort((a,b)=>a.localeCompare(b,"es-AR"));
brand.append(...brands.map(b => new Option(b,b)));
let selectedCategory = "Todos";
let currentProduct = null;
let currentPhoto = 0;
let lastFocused = null;
const PAGE_SIZE = 16;
let visibleLimit = PAGE_SIZE;

function updateProducts() {
  visibleLimit = PAGE_SIZE;
  renderProducts();
}
function renderFilters(){
  filters.replaceChildren(...categories.map(category => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = category;
    if (category === "Hoodies") button.title = "Buzos con capucha";
    if (category === "Buzos") button.title = "Buzos sin capucha";
    button.setAttribute("aria-pressed", String(category === selectedCategory));
    button.addEventListener("click", () => {
      selectedCategory = category;
      [...filters.children].forEach(b => b.setAttribute("aria-pressed", String(b.textContent === selectedCategory)));
      updateProducts();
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
  card.dataset.id = product.id;
  const visual = node("button", "product-visual");
  visual.type = "button";
  visual.setAttribute("aria-label", "Ver detalles de " + fullName(product) + ", " + product.color);
  visual.addEventListener("click", () => openProduct(product, visual));
  const img = node("img");
  img.src = product.imagenes[0];
  img.alt = fullName(product) + " — " + product.color;
  img.width = 500; img.height = 500; img.loading = "lazy"; img.decoding = "async";
  const plus = node("span", "product-open", "+");
  plus.setAttribute("aria-hidden", "true");
  visual.append(img, plus);
  if(product.imagenes.length > 1){
    const camera = node("span","photo-number",product.imagenes.length + " fotos");
    visual.append(camera);
  }
  const info = node("div", "product-info");
  info.append(node("p","product-category",product.marca), node("h3","product-name",product.nombre), node("p","product-color",product.color));
  if (product.talles?.length) info.append(node("p", "product-sizes", "Talles: " + product.talles.join(" / ") + (product.calce ? " · " + product.calce : "")));
  if (hasPrice(product)) info.append(node("p","product-price",priceLabel(product.precio)));
  const consult = node("a", "product-consult", "Consultar ↗");
  consult.setAttribute("aria-label", "Consultar por WhatsApp sobre " + fullName(product) + ", " + product.color);
  externalLink(consult, wa(consultation(product)));
  card.append(visual, info, consult);
  return card;
}

function matchingProducts(){
  const query = normal(search.value.trim());
  const words = query.split(/\s+/).filter(Boolean);
  const filtered = PRODUCTS.filter(p => (selectedCategory === "Todos" || p.categoria === selectedCategory) &&
    (!brand.value || baseBrand(p) === brand.value) &&
    words.every(w => normal([p.nombre,p.categoria,p.marca,p.color,p.id,p.linea,p.calce,...(p.talles || []), p.categoria === "Hoodies" ? "buzo con capucha" : p.categoria === "Buzos" ? "buzo sin capucha" : ""].join(" ")).includes(w)));
  if(sort.value === "brand") filtered.sort((a,b)=>a.marca.localeCompare(b.marca,"es-AR") || a.nombre.localeCompare(b.nombre,"es-AR"));
  if(sort.value === "name") filtered.sort((a,b)=>a.nombre.localeCompare(b.nombre,"es-AR") || a.marca.localeCompare(b.marca,"es-AR"));
  if(sort.value === "price-asc" || sort.value === "price-desc"){
    const dir = sort.value === "price-asc" ? 1 : -1;
    filtered.sort((a,b)=>Number(hasPrice(b))-Number(hasPrice(a)) || (hasPrice(a)&&hasPrice(b) ? dir*(a.precio-b.precio) : 0));
  }
  return filtered;
}

function renderProducts(append=false) {
  const filtered = matchingProducts();
  const products = $("#products");
  const shown = Math.min(visibleLimit,filtered.length);
  if(append) {
    const rendered = products.children.length;
    products.append(...filtered.slice(rendered,shown).map(productCard));
  } else products.replaceChildren(...filtered.slice(0,shown).map(productCard));
  $("#count").textContent = filtered.length === 0 ? "0 prendas" : (shown < filtered.length ? shown + " de " : "") + filtered.length + (filtered.length === 1 ? " prenda" : " prendas");
  $("#empty").hidden = filtered.length > 0;
  $("#load-more").hidden = shown >= filtered.length;
}

function updateDetailLink() {
  if (!currentProduct) return;
  externalLink($("#detail-wa"), wa(consultation(currentProduct, $("#size").value)));
}

function showPhoto(index){
  if(!currentProduct) return;
  const photos=currentProduct.imagenes;
  currentPhoto=(index+photos.length)%photos.length;
  const img=$("#detail-image");
  img.src=photos[currentPhoto];
  img.alt=fullName(currentProduct)+" — foto "+(currentPhoto+1)+" de "+photos.length;
  $("#gallery-count").textContent=(currentPhoto+1)+" / "+photos.length;
  const multi=photos.length>1;
  $("#gallery-count").hidden=!multi;
  $("#prev-photo").hidden=!multi;
  $("#next-photo").hidden=!multi;
  [...$("#gallery-thumbs").children].forEach((b,i)=> b.setAttribute("aria-pressed",String(i===currentPhoto)));
}

function openProduct(product, trigger) {
  currentProduct = product;
  lastFocused = trigger;
  $("#detail-name").textContent = product.nombre;
  $("#detail-color").textContent = product.color;
  $("#detail-category").textContent = product.marca+" · "+product.categoria+(product.linea && product.linea !== "Ojotas" ? " · "+product.linea : "");
  const price=$("#detail-price");
  price.hidden=!hasPrice(product);
  price.textContent=hasPrice(product)?priceLabel(product.precio):"";
  const sizeInfo=$("#detail-size-info");
  sizeInfo.hidden=!(product.talles?.length);
  sizeInfo.textContent=product.talles?.length ? "Talles: "+product.talles.join(" / ")+(product.calce ? " · "+product.calce : "") : "";
  $("#detail-note").textContent = "Código de producto: "+product.id;
  $("#detail-caption").textContent = CONFIG.contactoConfirmado ? "Confirmá disponibilidad y detalles con nosotros antes de comprar." : "Confirmá disponibilidad y detalles antes de comprar. Contacto de referencia.";
  const thumbs=$("#gallery-thumbs");
  thumbs.replaceChildren(...product.imagenes.map((src,i)=>{
    const thumb=node("button","gallery-thumb");
    thumb.type="button";thumb.setAttribute("aria-label","Ver foto "+(i+1));
    const image=node("img");image.src=src;image.alt="";image.loading="lazy";
    thumb.append(image);thumb.addEventListener("click",()=>showPhoto(i));return thumb;
  }));
  thumbs.hidden=product.imagenes.length===1;
  showPhoto(0);
  const sizes=product.talles?.length ? product.talles : ["XS","S","M","L","XL","XXL","Otro"];
  $("#size").replaceChildren(new Option("A consultar",""),...sizes.map(t=>new Option(t,t)));
  $("#size").value="";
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
$("#prev-photo").addEventListener("click",()=>showPhoto(currentPhoto-1));
$("#next-photo").addEventListener("click",()=>showPhoto(currentPhoto+1));
dialog.addEventListener("keydown",e=>{
  if(e.target.tagName==="SELECT" || !currentProduct) return;
  if(e.key==="ArrowLeft"){e.preventDefault();showPhoto(currentPhoto-1)}
  if(e.key==="ArrowRight"){e.preventDefault();showPhoto(currentPhoto+1)}
});
$("#close-dialog").addEventListener("click", closeProduct);
dialog.addEventListener("click", e => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeProduct();
  }
});
dialog.addEventListener("close", () => { lastFocused?.focus(); currentProduct = null; });
$("#size").addEventListener("change", updateDetailLink);

search.addEventListener("input", updateProducts);
sort.addEventListener("change", updateProducts);
brand.addEventListener("change", updateProducts);
$("#more").addEventListener("click", () => {visibleLimit += PAGE_SIZE;renderProducts(true)});
$("#reset").addEventListener("click", () => {
  selectedCategory = "Todos"; search.value = ""; sort.value = "featured"; brand.value="";
  renderFilters(); updateProducts(); search.focus();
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

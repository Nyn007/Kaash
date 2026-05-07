import { useState, useEffect, useRef } from "react";

const WHATSAPP_NUMBER = "919999999999";
const INSTAGRAM_HANDLE = "kaash.official";
const STORE_ADDRESS = "Kaash, Mumbai, Maharashtra, India";
const STORE_EMAIL = "hello@kaash.in";
const STORE_PHONE = "+91 99999 99999";
const WHATSAPP_COMMUNITY = "https://chat.whatsapp.com/your-community-link";

const GOOGLE_FONT = `@import url('https://fonts.googleapis.com/css2?family=Borel&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap');`;

const CATEGORIES = ["All", "Co-ord Sets", "Suits", "Sharara", "Gharara", "Kurtis", "Lehengas"];
const SIZES = ["S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL", "6XL"];

const INITIAL_PRODUCTS = [
  {
    id: 1, name: "Ivory Embroidered Co-ord Set", category: "Co-ord Sets",
    price: 4999, originalPrice: 6500, isNew: true, isSale: false,
    sizes: ["S", "M", "L", "XL"], fabric: "Pure Georgette with Chikankari Embroidery",
    description: "A timeless ivory co-ord set featuring intricate chikankari embroidery. Perfect for festive occasions and intimate gatherings.",
    images: ["https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80", "https://images.unsplash.com/photo-1583391733956-6c78276477e1?w=600&q=80"],
    video: null,
  },
  {
    id: 2, name: "Rose Silk Anarkali Suit", category: "Suits",
    price: 7499, originalPrice: 9000, isNew: false, isSale: true,
    sizes: ["M", "L", "XL", "2XL", "3XL"], fabric: "Pure Silk with Zari Border",
    description: "Draped in blush rose silk, this anarkali suit exudes grace and sophistication. The zari border adds a regal touch.",
    images: ["https://images.unsplash.com/photo-1559563458-527698bf5295?w=600&q=80", "https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=600&q=80"],
    video: null,
  },
  {
    id: 3, name: "Midnight Sharara Set", category: "Sharara",
    price: 5999, originalPrice: 5999, isNew: true, isSale: false,
    sizes: ["S", "M", "L"], fabric: "Velvet with Pearl Embellishments",
    description: "Deep midnight velvet sharara with delicate pearl work. Make a statement at every event.",
    images: ["https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80"],
    video: null,
  },
  {
    id: 4, name: "Blush Gharara Collection", category: "Gharara",
    price: 8999, originalPrice: 12000, isNew: false, isSale: true,
    sizes: ["S", "M", "L", "XL", "2XL"], fabric: "Net with Sequin Embroidery",
    description: "A bridal-worthy gharara in soft blush with heavy sequin embroidery. Crafted for the modern bride.",
    images: ["https://images.unsplash.com/photo-1609873814058-a8928924184a?w=600&q=80"],
    video: null,
  },
  {
    id: 5, name: "Sage Green Kurti Set", category: "Kurtis",
    price: 2499, originalPrice: 3200, isNew: true, isSale: false,
    sizes: ["S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL", "6XL"], fabric: "Cotton Cambric with Block Print",
    description: "Effortless everyday elegance in sage green block-printed cotton. A Kaash signature style.",
    images: ["https://images.unsplash.com/photo-1588117305388-c2631a279f82?w=600&q=80"],
    video: null,
  },
  {
    id: 6, name: "Crimson Lehenga Choli", category: "Lehengas",
    price: 14999, originalPrice: 18000, isNew: false, isSale: true,
    sizes: ["S", "M", "L", "XL"], fabric: "Raw Silk with Gota Patti Work",
    description: "Bridal crimson lehenga with intricate gota patti handwork. A heirloom piece for your most special moments.",
    images: ["https://images.unsplash.com/photo-1603189343302-e603f7add05a?w=600&q=80"],
    video: null,
  },
];

const css = `
${GOOGLE_FONT}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root {
  --kaash-cream: #F8F4EF;
  --kaash-dark: #1A1714;
  --kaash-gold: #C4975A;
  --kaash-gold-light: #E8D5B7;
  --kaash-rose: #D4A5A5;
  --kaash-warm: #8B7355;
  --kaash-text: #2C2420;
  --kaash-muted: #8C7B6E;
  --kaash-border: rgba(196,151,90,0.25);
  --kaash-white: #FEFCF9;
  --nav-height: 70px;
}
body { font-family: 'Cormorant Garamond', Georgia, serif; background: var(--kaash-cream); color: var(--kaash-text); -webkit-font-smoothing: antialiased; overflow-x: hidden; }
.font-brand { font-family: 'Borel', cursive; }
.page { min-height: 100vh; }
img { max-width: 100%; display: block; }
button { cursor: pointer; border: none; background: none; font-family: inherit; }
input, select, textarea { font-family: inherit; }
a { text-decoration: none; color: inherit; }

/* ── NAV ── */
.nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; height: var(--nav-height); background: rgba(248,244,239,0.97); backdrop-filter: blur(12px); border-bottom: 1px solid var(--kaash-border); display: flex; align-items: center; justify-content: space-between; padding: 0 48px; }
.nav-logo { font-family: 'Borel', cursive; font-size: 28px; color: var(--kaash-dark); letter-spacing: 0.5px; cursor: pointer; flex-shrink: 0; }
.nav-links { display: flex; gap: 32px; }
.nav-link { font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: var(--kaash-warm); transition: color 0.2s; font-weight: 400; cursor: pointer; white-space: nowrap; }
.nav-link:hover, .nav-link.active { color: var(--kaash-dark); }
.nav-actions { display: flex; gap: 16px; align-items: center; flex-shrink: 0; }
.nav-menu-btn { display: none; font-size: 24px; color: var(--kaash-dark); padding: 4px; line-height: 1; }
.mobile-menu { display: none; position: fixed; inset: 0; background: var(--kaash-cream); z-index: 200; flex-direction: column; align-items: center; justify-content: center; gap: 40px; }
.mobile-menu.open { display: flex; }
.mobile-menu .nav-link { font-size: 16px; letter-spacing: 3px; }
.mobile-close { position: absolute; top: 24px; right: 24px; font-size: 28px; background: none; border: none; color: var(--kaash-dark); cursor: pointer; }

/* ── HERO ── */
.hero { padding-top: var(--nav-height); min-height: 100vh; display: grid; grid-template-columns: 1fr 1fr; position: relative; overflow: hidden; }
.hero-left { display: flex; flex-direction: column; justify-content: center; padding: 80px 60px 80px 48px; }
.hero-eyebrow { font-size: 11px; letter-spacing: 4px; text-transform: uppercase; color: var(--kaash-gold); margin-bottom: 24px; }
.hero-title { font-family: 'Borel', cursive; font-size: clamp(36px, 5vw, 80px); line-height: 1.1; color: var(--kaash-dark); margin-bottom: 24px; }
.hero-subtitle { font-size: clamp(15px, 1.8vw, 18px); color: var(--kaash-muted); line-height: 1.7; max-width: 400px; margin-bottom: 40px; font-style: italic; }
.hero-ctas { display: flex; gap: 16px; flex-wrap: wrap; }
.btn-primary { background: var(--kaash-dark); color: var(--kaash-cream); padding: 14px 32px; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; transition: all 0.3s; display: inline-block; text-align: center; }
.btn-primary:hover { background: var(--kaash-gold); color: var(--kaash-dark); }
.btn-outline { border: 1px solid var(--kaash-dark); color: var(--kaash-dark); padding: 14px 32px; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; transition: all 0.3s; display: inline-block; text-align: center; }
.btn-outline:hover { background: var(--kaash-dark); color: var(--kaash-cream); }
.hero-right { position: relative; background: var(--kaash-gold-light); overflow: hidden; min-height: 400px; }
.hero-right img { width: 100%; height: 100%; object-fit: cover; }
.hero-badge { position: absolute; bottom: 40px; left: -20px; background: var(--kaash-dark); color: var(--kaash-cream); padding: 14px 32px 14px 40px; font-size: 11px; letter-spacing: 3px; text-transform: uppercase; }

/* ── SECTIONS ── */
.section { padding: 72px 48px; max-width: 1300px; margin: 0 auto; }
.section-full { padding: 72px 48px; }
.section-header { text-align: center; margin-bottom: 48px; }
.section-label { font-size: 11px; letter-spacing: 4px; text-transform: uppercase; color: var(--kaash-gold); display: block; margin-bottom: 12px; }
.section-title { font-family: 'Borel', cursive; font-size: clamp(28px, 3.5vw, 52px); color: var(--kaash-dark); line-height: 1.2; }
.section-divider { width: 60px; height: 1px; background: var(--kaash-gold); margin: 18px auto 0; }

/* ── COLLECTION CARDS ── */
.collections-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3px; }
.collection-card { position: relative; overflow: hidden; aspect-ratio: 3/4; cursor: pointer; }
.collection-card img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s ease; }
.collection-card:hover img { transform: scale(1.05); }
.collection-card-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(26,23,20,0.72) 0%, transparent 55%); display: flex; align-items: flex-end; padding: 20px; }
.collection-card-name { font-family: 'Borel', cursive; font-size: clamp(16px, 2vw, 22px); color: white; }

/* ── PRODUCTS GRID ── */
.products-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 28px; }
.product-card { cursor: pointer; }
.product-img-wrap { position: relative; overflow: hidden; aspect-ratio: 3/4; background: var(--kaash-gold-light); margin-bottom: 14px; }
.product-img-wrap img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
.product-card:hover .product-img-wrap img { transform: scale(1.04); }
.badge { position: absolute; top: 10px; left: 10px; padding: 4px 10px; font-size: 10px; letter-spacing: 2px; text-transform: uppercase; }
.badge-new { background: var(--kaash-dark); color: var(--kaash-cream); }
.badge-sale { background: var(--kaash-gold); color: var(--kaash-dark); }
.product-name { font-size: 15px; font-weight: 400; color: var(--kaash-dark); margin-bottom: 5px; line-height: 1.3; }
.product-price { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
.price-current { font-size: 17px; color: var(--kaash-dark); }
.price-original { font-size: 13px; color: var(--kaash-muted); text-decoration: line-through; }
.product-category { font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: var(--kaash-gold); margin-bottom: 4px; }

/* ── FILTERS ── */
.filters-bar { display: flex; gap: 12px; flex-wrap: wrap; align-items: flex-start; padding: 20px 0; border-bottom: 1px solid var(--kaash-border); margin-bottom: 36px; }
.filters-row { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; width: 100%; }
.filter-select { border: 1px solid var(--kaash-border); background: var(--kaash-white); padding: 9px 16px; font-size: 12px; letter-spacing: 1px; color: var(--kaash-dark); outline: none; cursor: pointer; }
.filter-btn { border: 1px solid var(--kaash-border); background: transparent; padding: 8px 14px; font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: var(--kaash-warm); transition: all 0.2s; white-space: nowrap; }
.filter-btn.active, .filter-btn:hover { background: var(--kaash-dark); color: var(--kaash-cream); border-color: var(--kaash-dark); }
.price-filter { display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--kaash-warm); }
.price-filter input[type=range] { accent-color: var(--kaash-gold); width: 100px; }

/* ── PRODUCT DETAIL ── */
.product-detail { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; padding-top: 32px; }
.product-main-img { aspect-ratio: 3/4; overflow: hidden; background: var(--kaash-gold-light); margin-bottom: 12px; }
.product-main-img img, .product-main-img video { width: 100%; height: 100%; object-fit: cover; }
.product-thumbs { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px; }
.product-thumbs::-webkit-scrollbar { height: 3px; }
.product-thumbs::-webkit-scrollbar-thumb { background: var(--kaash-gold); }
.product-thumb { width: 72px; height: 90px; flex-shrink: 0; overflow: hidden; cursor: pointer; border: 2px solid transparent; transition: border-color 0.2s; }
.product-thumb.active { border-color: var(--kaash-gold); }
.product-thumb img { width: 100%; height: 100%; object-fit: cover; }
.product-info { padding-top: 4px; }
.product-detail-category { font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: var(--kaash-gold); margin-bottom: 10px; display: block; }
.product-detail-name { font-family: 'Borel', cursive; font-size: clamp(24px, 3vw, 38px); color: var(--kaash-dark); line-height: 1.2; margin-bottom: 16px; }
.product-detail-price { font-size: clamp(22px, 2.5vw, 28px); color: var(--kaash-dark); margin-bottom: 6px; }
.product-detail-original { font-size: 15px; color: var(--kaash-muted); text-decoration: line-through; margin-bottom: 28px; }
.size-section { margin-bottom: 28px; }
.size-label { font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: var(--kaash-warm); margin-bottom: 10px; display: block; }
.sizes-wrap { display: flex; gap: 8px; flex-wrap: wrap; }
.size-btn { width: 46px; height: 46px; border: 1px solid var(--kaash-border); font-size: 12px; color: var(--kaash-dark); transition: all 0.2s; display: flex; align-items: center; justify-content: center; position: relative; }
.size-btn.available:hover, .size-btn.selected { background: var(--kaash-dark); color: var(--kaash-cream); border-color: var(--kaash-dark); }
.size-btn.soldout { color: var(--kaash-muted); opacity: 0.45; cursor: not-allowed; }
.size-btn.soldout::after { content: ''; position: absolute; left: 0; right: 0; top: 50%; height: 1px; background: var(--kaash-muted); transform: rotate(-45deg); }
.detail-row { display: flex; gap: 12px; border-top: 1px solid var(--kaash-border); padding: 14px 0; font-size: 14px; }
.detail-key { color: var(--kaash-muted); min-width: 80px; font-size: 11px; letter-spacing: 1px; text-transform: uppercase; flex-shrink: 0; padding-top: 2px; }
.detail-val { color: var(--kaash-dark); line-height: 1.6; }
.enquiry-btns { display: flex; gap: 14px; margin-top: 32px; flex-direction: column; }
.btn-wa { background: #25D366; color: white; padding: 15px 24px; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; display: flex; align-items: center; justify-content: center; gap: 10px; transition: opacity 0.2s; }
.btn-wa:hover { opacity: 0.88; }
.btn-ig { background: linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045); color: white; padding: 15px 24px; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; display: flex; align-items: center; justify-content: center; gap: 10px; transition: opacity 0.2s; }
.btn-ig:hover { opacity: 0.88; }

/* ── ABOUT ── */
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 72px; align-items: center; }
.about-img { aspect-ratio: 4/5; overflow: hidden; background: var(--kaash-gold-light); }
.about-img img { width: 100%; height: 100%; object-fit: cover; }
.about-text h2 { font-family: 'Borel', cursive; font-size: clamp(30px, 3.5vw, 48px); color: var(--kaash-dark); line-height: 1.2; margin-bottom: 22px; }
.about-text p { font-size: clamp(15px, 1.5vw, 17px); color: var(--kaash-muted); line-height: 1.8; margin-bottom: 18px; font-style: italic; }
.about-values { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 36px; }
.value-item { border-top: 1px solid var(--kaash-border); padding-top: 18px; }
.value-num { font-family: 'Borel', cursive; font-size: 34px; color: var(--kaash-gold); }
.value-label { font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: var(--kaash-warm); margin-top: 4px; }

/* ── CONTACT ── */
.contact-wrap { max-width: 720px; margin: 0 auto; }
.contact-info { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 48px; }
.contact-card { border: 1px solid var(--kaash-border); padding: 28px 20px; text-align: center; }
.contact-card-icon { font-size: 26px; margin-bottom: 10px; }
.contact-card-label { font-size: 10px; letter-spacing: 3px; text-transform: uppercase; color: var(--kaash-muted); margin-bottom: 8px; }
.contact-card-value { font-size: 15px; color: var(--kaash-dark); word-break: break-all; }
.contact-btns { display: flex; flex-direction: column; gap: 14px; }

/* ── SALE BANNER ── */
.sale-banner { background: var(--kaash-dark); color: var(--kaash-cream); text-align: center; padding: 72px 24px; }
.sale-banner-title { font-family: 'Borel', cursive; font-size: clamp(32px, 5vw, 64px); margin-bottom: 14px; }
.sale-banner-sub { font-size: clamp(14px, 1.5vw, 16px); color: var(--kaash-gold-light); font-style: italic; margin-bottom: 36px; }

/* ── ADMIN ── */
.admin-wrap { padding-top: var(--nav-height); min-height: 100vh; background: var(--kaash-cream); }
.admin-header { background: var(--kaash-dark); color: var(--kaash-cream); padding: 28px 48px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; }
.admin-header h1 { font-family: 'Borel', cursive; font-size: clamp(24px, 3vw, 32px); }
.admin-body { max-width: 1200px; margin: 0 auto; padding: 40px 24px; }
.admin-grid { display: grid; grid-template-columns: 340px 1fr; gap: 40px; align-items: start; }
.admin-form { background: var(--kaash-white); border: 1px solid var(--kaash-border); padding: 28px; position: sticky; top: calc(var(--nav-height) + 16px); }
.admin-form h3 { font-family: 'Borel', cursive; font-size: 22px; color: var(--kaash-dark); margin-bottom: 22px; }
.form-group { margin-bottom: 18px; }
.form-label { font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: var(--kaash-warm); display: block; margin-bottom: 7px; }
.form-input { width: 100%; border: 1px solid var(--kaash-border); background: var(--kaash-cream); padding: 9px 12px; font-size: 14px; color: var(--kaash-dark); outline: none; transition: border-color 0.2s; }
.form-input:focus { border-color: var(--kaash-gold); }
.form-textarea { width: 100%; border: 1px solid var(--kaash-border); background: var(--kaash-cream); padding: 9px 12px; font-size: 14px; color: var(--kaash-dark); outline: none; resize: vertical; min-height: 75px; }
.sizes-check { display: flex; flex-wrap: wrap; gap: 6px; }
.size-check-btn { border: 1px solid var(--kaash-border); padding: 5px 11px; font-size: 12px; cursor: pointer; transition: all 0.2s; background: transparent; color: var(--kaash-dark); }
.size-check-btn.checked { background: var(--kaash-dark); color: var(--kaash-cream); }
.admin-product-row { background: var(--kaash-white); border: 1px solid var(--kaash-border); padding: 16px 20px; margin-bottom: 10px; display: flex; align-items: center; gap: 16px; }
.admin-product-img { width: 56px; height: 72px; object-fit: cover; flex-shrink: 0; background: var(--kaash-gold-light); }
.admin-product-info { flex: 1; min-width: 0; }
.admin-product-name { font-size: 14px; color: var(--kaash-dark); font-weight: 400; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.admin-product-meta { font-size: 11px; color: var(--kaash-muted); margin-top: 3px; }
.admin-product-actions { display: flex; gap: 6px; flex-shrink: 0; }
.btn-edit { border: 1px solid var(--kaash-border); padding: 7px 14px; font-size: 10px; letter-spacing: 1px; text-transform: uppercase; color: var(--kaash-warm); transition: all 0.2s; background: transparent; white-space: nowrap; }
.btn-edit:hover { border-color: var(--kaash-gold); color: var(--kaash-gold); }
.btn-delete { border: 1px solid rgba(200,80,80,0.3); padding: 7px 14px; font-size: 10px; letter-spacing: 1px; text-transform: uppercase; color: #c85050; transition: all 0.2s; background: transparent; white-space: nowrap; }
.btn-delete:hover { background: #c85050; color: white; }
.toggle-sale-new { display: flex; gap: 10px; }
.toggle-btn { flex: 1; border: 1px solid var(--kaash-border); padding: 8px; font-size: 10px; letter-spacing: 1px; text-transform: uppercase; color: var(--kaash-warm); transition: all 0.2s; background: transparent; }
.toggle-btn.on { background: var(--kaash-gold); color: var(--kaash-dark); border-color: var(--kaash-gold); }
.img-upload-area { border: 2px dashed var(--kaash-border); padding: 18px; text-align: center; cursor: pointer; transition: border-color 0.2s; }
.img-upload-area:hover { border-color: var(--kaash-gold); }
.img-upload-area p { font-size: 12px; color: var(--kaash-muted); }
.img-preview-row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px; }
.img-preview-item { position: relative; width: 66px; height: 84px; }
.img-preview-item img { width: 100%; height: 100%; object-fit: cover; }
.img-remove { position: absolute; top: -6px; right: -6px; width: 18px; height: 18px; background: #c85050; color: white; border: none; border-radius: 50%; font-size: 11px; cursor: pointer; display: flex; align-items: center; justify-content: center; line-height: 1; }
.save-btn { width: 100%; background: var(--kaash-dark); color: var(--kaash-cream); padding: 13px; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; border: none; cursor: pointer; transition: background 0.2s; margin-top: 8px; }
.save-btn:hover { background: var(--kaash-gold); color: var(--kaash-dark); }
.cancel-btn { width: 100%; background: transparent; color: var(--kaash-muted); padding: 10px; font-size: 11px; letter-spacing: 1px; text-transform: uppercase; border: 1px solid var(--kaash-border); cursor: pointer; margin-top: 8px; }

/* ── MARQUEE ── */
.marquee-wrap { background: var(--kaash-dark); color: var(--kaash-gold); padding: 14px 0; overflow: hidden; }
.marquee-inner { display: flex; white-space: nowrap; animation: marquee 22s linear infinite; }
.marquee-text { font-size: 11px; letter-spacing: 4px; text-transform: uppercase; padding: 0 40px; }
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }

/* ── FOOTER ── */
.footer { background: var(--kaash-dark); color: var(--kaash-cream); padding: 72px 48px 36px; }
.footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 40px; margin-bottom: 52px; }
.footer-brand-name { font-family: 'Borel', cursive; font-size: 34px; margin-bottom: 14px; }
.footer-tagline { font-size: 14px; color: var(--kaash-gold-light); font-style: italic; line-height: 1.7; }
.footer-col-title { font-size: 10px; letter-spacing: 3px; text-transform: uppercase; color: var(--kaash-gold); margin-bottom: 18px; display: block; }
.footer-link { display: block; font-size: 13px; color: rgba(254,252,249,0.6); margin-bottom: 10px; transition: color 0.2s; cursor: pointer; }
.footer-link:hover { color: var(--kaash-cream); }
.footer-bottom { border-top: 1px solid rgba(196,151,90,0.2); padding-top: 28px; display: flex; justify-content: space-between; align-items: center; font-size: 12px; color: rgba(254,252,249,0.4); flex-wrap: wrap; gap: 8px; }
.social-links { display: flex; gap: 12px; }
.social-link { width: 36px; height: 36px; border: 1px solid rgba(196,151,90,0.3); display: flex; align-items: center; justify-content: center; color: var(--kaash-gold); font-size: 14px; transition: all 0.2s; cursor: pointer; }
.social-link:hover { background: var(--kaash-gold); color: var(--kaash-dark); }

/* ── UTILS ── */
.fade-in { animation: fadeIn 0.45s ease; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
.page-wrap { padding-top: var(--nav-height); }
.admin-notice { background: rgba(196,151,90,0.1); border: 1px solid var(--kaash-border); padding: 12px 20px; font-size: 13px; color: var(--kaash-warm); margin-bottom: 24px; text-align: center; }

/* ══════════════════════════════════════
   TABLET  601px – 1024px
══════════════════════════════════════ */
@media (max-width: 1024px) {
  /* Nav */
  .nav { padding: 0 24px; }
  .nav-links { gap: 20px; }
  .nav-link { font-size: 11px; letter-spacing: 1.5px; }

  /* Hero */
  .hero { grid-template-columns: 1fr 1fr; min-height: auto; }
  .hero-left { padding: 56px 36px 56px 28px; }
  .hero-right { min-height: 480px; }
  .hero-badge { font-size: 10px; padding: 12px 24px 12px 36px; }

  /* Sections */
  .section { padding: 56px 28px; }
  .section-full { padding: 56px 28px; }

  /* Collections */
  .collections-grid { grid-template-columns: repeat(3, 1fr); }

  /* Products */
  .products-grid { grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 20px; }

  /* About */
  .about-grid { gap: 40px; }

  /* Product detail */
  .product-detail { gap: 40px; }
  .product-detail-name { font-size: 28px; }

  /* Admin */
  .admin-grid { grid-template-columns: 300px 1fr; gap: 28px; }
  .admin-form { padding: 22px; }
  .admin-header { padding: 22px 28px; }
  .admin-body { padding: 28px 16px; }

  /* Footer */
  .footer { padding: 56px 28px 28px; }
  .footer-grid { grid-template-columns: 1fr 1fr; gap: 32px; }
}

/* ══════════════════════════════════════
   LARGE TABLET / SMALL LAPTOP  769px – 1024px
══════════════════════════════════════ */
@media (max-width: 900px) {
  /* Nav – switch to hamburger */
  .nav-links { display: none; }
  .nav-menu-btn { display: block; }

  /* Hero – stack */
  .hero { grid-template-columns: 1fr; min-height: auto; }
  .hero-left { padding: 48px 28px 40px; order: 2; }
  .hero-right { order: 1; min-height: 55vw; max-height: 520px; }
  .hero-badge { display: none; }

  /* Collections */
  .collections-grid { grid-template-columns: repeat(2, 1fr); gap: 3px; }

  /* About */
  .about-grid { grid-template-columns: 1fr; gap: 36px; }
  .about-img { aspect-ratio: 16/9; max-height: 380px; }

  /* Product detail */
  .product-detail { grid-template-columns: 1fr; gap: 36px; }

  /* Admin */
  .admin-grid { grid-template-columns: 1fr; }
  .admin-form { position: static; }

  /* Contact */
  .contact-info { grid-template-columns: 1fr 1fr; gap: 16px; }

  /* Footer */
  .footer-grid { grid-template-columns: 1fr 1fr; }
}

/* ══════════════════════════════════════
   MOBILE  ≤ 600px
══════════════════════════════════════ */
@media (max-width: 600px) {
  :root { --nav-height: 60px; }

  /* Nav */
  .nav { padding: 0 16px; }
  .nav-logo { font-size: 24px; }
  .nav-menu-btn { font-size: 22px; }

  /* Hero */
  .hero-left { padding: 36px 16px 32px; }
  .hero-right { min-height: 64vw; max-height: 360px; }
  .hero-eyebrow { font-size: 10px; letter-spacing: 3px; margin-bottom: 16px; }
  .hero-ctas { flex-direction: column; gap: 10px; }
  .btn-primary, .btn-outline { width: 100%; padding: 14px 20px; font-size: 12px; }

  /* Sections */
  .section { padding: 48px 16px; }
  .section-full { padding: 48px 16px; }
  .section-header { margin-bottom: 32px; }

  /* Collections – 2 col on mobile too */
  .collections-grid { grid-template-columns: repeat(2, 1fr); gap: 2px; }
  .collection-card-name { font-size: 14px; }

  /* Products */
  .products-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
  .product-name { font-size: 13px; }
  .price-current { font-size: 15px; }
  .price-original { font-size: 12px; }
  .product-img-wrap { margin-bottom: 10px; }

  /* Filters */
  .filters-bar { gap: 8px; }
  .filter-btn { padding: 7px 10px; font-size: 9px; }
  .filter-select { padding: 8px 10px; font-size: 12px; }
  .price-filter { font-size: 11px; }
  .price-filter input[type=range] { width: 80px; }

  /* Product detail */
  .product-detail { gap: 24px; padding-top: 16px; }
  .product-detail-name { font-size: 24px; }
  .product-detail-price { font-size: 22px; }
  .product-thumbs { gap: 6px; }
  .product-thumb { width: 60px; height: 76px; }
  .size-btn { width: 42px; height: 42px; font-size: 11px; }
  .enquiry-btns { gap: 10px; margin-top: 24px; }
  .btn-wa, .btn-ig { padding: 14px 16px; font-size: 12px; }

  /* About */
  .about-grid { gap: 28px; }
  .about-img { aspect-ratio: 4/3; max-height: 280px; }
  .about-values { grid-template-columns: 1fr 1fr; gap: 16px; }
  .value-num { font-size: 28px; }

  /* Contact */
  .contact-info { grid-template-columns: 1fr; gap: 14px; }
  .contact-card { padding: 22px 16px; }

  /* Sale banner */
  .sale-banner { padding: 52px 16px; }

  /* Admin */
  .admin-header { padding: 18px 16px; }
  .admin-body { padding: 20px 12px; }
  .admin-form { padding: 18px 14px; }
  .admin-product-row { flex-wrap: wrap; gap: 12px; padding: 14px; }
  .admin-product-actions { width: 100%; justify-content: flex-end; }
  .admin-product-img { width: 48px; height: 62px; }

  /* Footer */
  .footer { padding: 48px 16px 28px; }
  .footer-grid { grid-template-columns: 1fr; gap: 28px; }
  .footer-brand-name { font-size: 28px; }
  .footer-bottom { flex-direction: column; text-align: center; gap: 12px; }
}

/* ── Extra small phones ── */
@media (max-width: 380px) {
  .collections-grid { grid-template-columns: 1fr; }
  .products-grid { grid-template-columns: 1fr; }
  .about-values { grid-template-columns: 1fr; }
  .hero-right { min-height: 260px; }
}
`;

function getWALink(productName) {
  const msg = encodeURIComponent(`Hi, I'm interested in this product: ${productName}`);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
}
function getIGLink() {
  return `https://instagram.com/${INSTAGRAM_HANDLE}`;
}

// ── STORAGE HELPERS ──────────────────────────────────────────────────
function loadProducts() {
  try {
    const raw = localStorage.getItem("kaash_products");
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return INITIAL_PRODUCTS;
}
function saveProducts(prods) {
  try { localStorage.setItem("kaash_products", JSON.stringify(prods)); } catch (e) {}
}

// ── ICON SVGs (inline, no external dependency) ───────────────────────
const IconWA = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);
const IconIG = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
  </svg>
);

// ── COMPONENTS ───────────────────────────────────────────────────────
function Nav({ page, setPage, adminMode, setAdminMode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { label: "Home", key: "home" },
    { label: "Shop", key: "shop" },
    { label: "About", key: "about" },
    { label: "Contact", key: "contact" },
  ];
  return (
    <>
      <nav className="nav">
        <span className="nav-logo font-brand" onClick={() => setPage("home")} style={{ cursor: "pointer" }}>Kaash</span>
        <div className="nav-links">
          {links.map(l => (
            <span key={l.key} className={`nav-link ${page === l.key ? "active" : ""}`} onClick={() => setPage(l.key)}>{l.label}</span>
          ))}
        </div>
        <div className="nav-actions">
          <span className="nav-link" style={{ fontSize: 11, cursor: "pointer", color: adminMode ? "var(--kaash-gold)" : "var(--kaash-muted)" }} onClick={() => { setAdminMode(!adminMode); setPage("admin"); }}>
            {adminMode ? "✦ Admin" : "Admin"}
          </span>
          <button className="nav-menu-btn" onClick={() => setMenuOpen(true)}>☰</button>
        </div>
      </nav>
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <button className="mobile-close" onClick={() => setMenuOpen(false)}>✕</button>
        {links.map(l => (
          <span key={l.key} className="nav-link" style={{ fontSize: 20 }} onClick={() => { setPage(l.key); setMenuOpen(false); }}>{l.label}</span>
        ))}
        <span className="nav-link" style={{ fontSize: 14, color: "var(--kaash-gold)" }} onClick={() => { setPage("admin"); setMenuOpen(false); }}>Admin Panel</span>
      </div>
    </>
  );
}

function Marquee() {
  const texts = ["New Arrivals ✦", "Festive Collection ✦", "Handcrafted Luxury ✦", "Premium Ethnicwear ✦", "Made With Love ✦"];
  const repeated = [...texts, ...texts, ...texts];
  return (
    <div className="marquee-wrap">
      <div className="marquee-inner">
        {repeated.map((t, i) => <span key={i} className="marquee-text">{t}</span>)}
      </div>
    </div>
  );
}

function ProductCard({ product, onClick }) {
  return (
    <div className="product-card fade-in" onClick={() => onClick(product)}>
      <div className="product-img-wrap">
        <img src={product.images[0]} alt={product.name} loading="lazy" />
        {product.isNew && <span className="badge badge-new">New</span>}
        {product.isSale && <span className="badge badge-sale" style={{ top: product.isNew ? 44 : 12 }}>Sale</span>}
      </div>
      <div className="product-category">{product.category}</div>
      <div className="product-name">{product.name}</div>
      <div className="product-price">
        <span className="price-current">₹{product.price.toLocaleString("en-IN")}</span>
        {product.originalPrice > product.price && (
          <span className="price-original">₹{product.originalPrice.toLocaleString("en-IN")}</span>
        )}
      </div>
    </div>
  );
}

// ── HOME PAGE ────────────────────────────────────────────────────────
function HomePage({ products, setPage, setSelectedProduct }) {
  const newArrivals = products.filter(p => p.isNew).slice(0, 4);
  const saleItems = products.filter(p => p.isSale).slice(0, 4);
  const featured = [
    { name: "Co-ord Sets", img: products.find(p => p.category === "Co-ord Sets")?.images[0] || "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600" },
    { name: "Suits", img: products.find(p => p.category === "Suits")?.images[0] || "https://images.unsplash.com/photo-1559563458-527698bf5295?w=600" },
    { name: "Sharara", img: products.find(p => p.category === "Sharara")?.images[0] || "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600" },
    { name: "Lehengas", img: products.find(p => p.category === "Lehengas")?.images[0] || "https://images.unsplash.com/photo-1603189343302-e603f7add05a?w=600" },
    { name: "Kurtis", img: products.find(p => p.category === "Kurtis")?.images[0] || "https://images.unsplash.com/photo-1588117305388-c2631a279f82?w=600" },
    { name: "Gharara", img: products.find(p => p.category === "Gharara")?.images[0] || "https://images.unsplash.com/photo-1609873814058-a8928924184a?w=600" },
  ];

  const handleProductClick = (p) => { setSelectedProduct(p); setPage("product"); };

  return (
    <div className="page">
      {/* HERO */}
      <section className="hero">
        <div className="hero-left">
          <span className="hero-eyebrow">New Collection 2025</span>
          <h1 className="hero-title">Wear the Art of India</h1>
          <p className="hero-subtitle">Curated ethnicwear that celebrates femininity — from festive co-ords to bridal lehengas.</p>
          <div className="hero-ctas">
            <button className="btn-primary" onClick={() => setPage("shop")}>Shop Collection</button>
            <a className="btn-outline" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I'd like to explore Kaash collections!")}`} target="_blank" rel="noreferrer">Enquire on WhatsApp</a>
          </div>
        </div>
        <div className="hero-right">
          <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&q=90" alt="Kaash Collection" />
          <div className="hero-badge">Premium Ethnicwear</div>
        </div>
      </section>

      <Marquee />

      {/* FEATURED COLLECTIONS */}
      <section className="section">
        <div className="section-header">
          <span className="section-label">Browse by</span>
          <h2 className="section-title">Our Collections</h2>
          <div className="section-divider"></div>
        </div>
        <div className="collections-grid">
          {featured.map(c => (
            <div key={c.name} className="collection-card" onClick={() => setPage("shop")}>
              <img src={c.img} alt={c.name} loading="lazy" />
              <div className="collection-card-overlay">
                <span className="collection-card-name">{c.name}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NEW ARRIVALS */}
      {newArrivals.length > 0 && (
        <section style={{ background: "var(--kaash-white)" }}>
          <div className="section">
            <div className="section-header">
              <span className="section-label">Just In</span>
              <h2 className="section-title">New Arrivals</h2>
              <div className="section-divider"></div>
            </div>
            <div className="products-grid">
              {newArrivals.map(p => <ProductCard key={p.id} product={p} onClick={handleProductClick} />)}
            </div>
            <div style={{ textAlign: "center", marginTop: 48 }}>
              <button className="btn-outline" onClick={() => setPage("shop")}>View All</button>
            </div>
          </div>
        </section>
      )}

      {/* SALE SECTION */}
      {saleItems.length > 0 && (
        <>
          <div className="sale-banner">
            <h2 className="sale-banner-title">Festive Sale</h2>
            <p className="sale-banner-sub">Up to 40% off on select pieces. Limited stock available.</p>
            <button className="btn-primary" style={{ background: "var(--kaash-gold)", color: "var(--kaash-dark)" }} onClick={() => setPage("shop")}>Shop Sale</button>
          </div>
          <section className="section">
            <div className="products-grid">
              {saleItems.map(p => <ProductCard key={p.id} product={p} onClick={handleProductClick} />)}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

// ── SHOP PAGE ────────────────────────────────────────────────────────
function ShopPage({ products, setPage, setSelectedProduct }) {
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(20000);
  const [sort, setSort] = useState("newest");
  const [sizeFilter, setSizeFilter] = useState("All");

  let filtered = products.filter(p => {
    if (category !== "All" && p.category !== category) return false;
    if (p.price > maxPrice) return false;
    if (sizeFilter !== "All" && !p.sizes.includes(sizeFilter)) return false;
    return true;
  });
  if (sort === "price-asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);

  const handleProductClick = (p) => { setSelectedProduct(p); setPage("product"); };

  return (
    <div className="page page-wrap fade-in">
      <div className="section" style={{ paddingTop: 48 }}>
        <div className="section-header">
          <span className="section-label">Browse</span>
          <h2 className="section-title">All Products</h2>
          <div className="section-divider"></div>
        </div>

        {/* FILTERS */}
        <div className="filters-bar">
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {CATEGORIES.map(c => (
              <button key={c} className={`filter-btn ${category === c ? "active" : ""}`} onClick={() => setCategory(c)}>{c}</button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
            <select className="filter-select" value={sizeFilter} onChange={e => setSizeFilter(e.target.value)}>
              <option value="All">All Sizes</option>
              {SIZES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <select className="filter-select" value={sort} onChange={e => setSort(e.target.value)}>
              <option value="newest">Newest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
            <div className="price-filter">
              <span style={{ fontSize: 12, letterSpacing: 1 }}>Up to ₹{maxPrice.toLocaleString("en-IN")}</span>
              <input type="range" min="1000" max="20000" step="500" value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} />
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: "var(--kaash-muted)", fontStyle: "italic", fontSize: 18 }}>No products found for this filter combination.</div>
        ) : (
          <div className="products-grid">
            {filtered.map(p => <ProductCard key={p.id} product={p} onClick={handleProductClick} />)}
          </div>
        )}
      </div>
    </div>
  );
}

// ── PRODUCT DETAIL PAGE ───────────────────────────────────────────────
function ProductPage({ product, setPage }) {
  const [activeMedia, setActiveMedia] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);

  const allMedia = [...(product.images || []), ...(product.video ? [{ type: "video", src: product.video }] : [])];

  return (
    <div className="page page-wrap fade-in">
      <div className="section" style={{ paddingTop: 32 }}>
        <button onClick={() => setPage("shop")} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--kaash-muted)", fontSize: 13, letterSpacing: 2, textTransform: "uppercase", marginBottom: 32, display: "flex", alignItems: "center", gap: 8 }}>
          ← Back to Shop
        </button>
        <div className="product-detail">
          {/* IMAGES */}
          <div className="product-images">
            <div className="product-main-img">
              {product.video && activeMedia === allMedia.length - 1 ? (
                <video src={product.video} controls style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <img src={product.images[activeMedia] || product.images[0]} alt={product.name} />
              )}
            </div>
            <div className="product-thumbs">
              {product.images.map((img, i) => (
                <div key={i} className={`product-thumb ${activeMedia === i ? "active" : ""}`} onClick={() => setActiveMedia(i)}>
                  <img src={img} alt={`view-${i}`} />
                </div>
              ))}
              {product.video && (
                <div className={`product-thumb ${activeMedia === product.images.length ? "active" : ""}`} onClick={() => setActiveMedia(product.images.length)} style={{ background: "var(--kaash-dark)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--kaash-cream)", fontSize: 20 }}>
                  ▶
                </div>
              )}
            </div>
          </div>

          {/* INFO */}
          <div className="product-info">
            <span className="product-detail-category">{product.category}</span>
            <h1 className="product-detail-name">{product.name}</h1>
            <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 8 }}>
              <span className="product-detail-price">₹{product.price.toLocaleString("en-IN")}</span>
              {product.originalPrice > product.price && (
                <span className="product-detail-original">₹{product.originalPrice.toLocaleString("en-IN")}</span>
              )}
              {product.isSale && <span className="badge badge-sale" style={{ position: "static" }}>Sale</span>}
            </div>

            {/* SIZES */}
            <div className="size-section">
              <span className="size-label">Select Size {selectedSize && `— ${selectedSize}`}</span>
              <div className="sizes-wrap">
                {SIZES.map(s => {
                  const avail = product.sizes.includes(s);
                  return (
                    <button
                      key={s}
                      className={`size-btn ${avail ? "available" : "soldout"} ${selectedSize === s ? "selected" : ""}`}
                      onClick={() => avail && setSelectedSize(s)}
                      title={avail ? s : `${s} — Sold Out`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
              <p style={{ fontSize: 12, color: "var(--kaash-muted)", marginTop: 10 }}>Greyed out sizes are currently sold out. Contact us to get notified.</p>
            </div>

            {/* DETAILS */}
            <div className="detail-row">
              <span className="detail-key">Fabric</span>
              <span className="detail-val">{product.fabric}</span>
            </div>
            <div className="detail-row">
              <span className="detail-key">About</span>
              <span className="detail-val">{product.description}</span>
            </div>

            {/* CTA */}
            <div className="enquiry-btns">
              <a className="btn-wa" href={getWALink(product.name)} target="_blank" rel="noreferrer">
                <IconWA /> Enquire on WhatsApp
              </a>
              <a className="btn-ig" href={getIGLink()} target="_blank" rel="noreferrer">
                <IconIG /> DM on Instagram
              </a>
            </div>

            <p style={{ fontSize: 12, color: "var(--kaash-muted)", marginTop: 16, textAlign: "center", fontStyle: "italic" }}>
              No online payment. We'll confirm availability and payment details via WhatsApp/Instagram.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── ABOUT PAGE ───────────────────────────────────────────────────────
function AboutPage() {
  return (
    <div className="page page-wrap fade-in">
      <div className="section" style={{ paddingTop: 60 }}>
        <div className="about-grid">
          <div className="about-img">
            <img src="https://images.unsplash.com/photo-1583391733956-6c78276477e1?w=800&q=85" alt="Kaash Brand" />
          </div>
          <div className="about-text">
            <span style={{ fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: "var(--kaash-gold)", display: "block", marginBottom: 16 }}>Our Story</span>
            <h2>Born from a love of Indian craft</h2>
            <p>Kaash was born from a single desire — to make Indian women feel extraordinary in their own skin. Every stitch, every thread, every embellishment tells a story of ancient craft reimagined for the modern woman.</p>
            <p>We work with master artisans across India to bring you garments that are more than fashion — they're heirlooms in the making. From the chikankari workshops of Lucknow to the block printers of Jaipur, Kaash is a celebration of India's unparalleled textile heritage.</p>
            <p>Because every woman deserves to feel like a work of art.</p>
            <div className="about-values">
              <div className="value-item">
                <div className="value-num">100%</div>
                <div className="value-label">Handcrafted</div>
              </div>
              <div className="value-item">
                <div className="value-num">50+</div>
                <div className="value-label">Artisan Partners</div>
              </div>
              <div className="value-item">
                <div className="value-num">500+</div>
                <div className="value-label">Happy Customers</div>
              </div>
              <div className="value-item">
                <div className="value-num">S–6XL</div>
                <div className="value-label">Inclusive Sizing</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── CONTACT PAGE ─────────────────────────────────────────────────────
function ContactPage() {
  return (
    <div className="page page-wrap fade-in">
      <div className="section" style={{ paddingTop: 60 }}>
        <div className="section-header">
          <span className="section-label">Reach Us</span>
          <h2 className="section-title">Get in Touch</h2>
          <div className="section-divider"></div>
        </div>
        <div className="contact-wrap">
          <div className="contact-info">
            <div className="contact-card">
              <div className="contact-card-icon">📍</div>
              <div className="contact-card-label">Store Address</div>
              <div className="contact-card-value" style={{ marginBottom: 16 }}>Mumbai, Maharashtra, India</div>
              <a href={`https://maps.google.com/?q=${encodeURIComponent(STORE_ADDRESS)}`} target="_blank" rel="noreferrer" className="btn-outline" style={{ display: "inline-block", padding: "10px 20px", fontSize: 12 }}>Get Directions →</a>
            </div>
            <div className="contact-card">
              <div className="contact-card-icon">📞</div>
              <div className="contact-card-label">Phone</div>
              <div className="contact-card-value">{STORE_PHONE}</div>
            </div>
            <div className="contact-card">
              <div className="contact-card-icon">✉️</div>
              <div className="contact-card-label">Email</div>
              <a href={`mailto:${STORE_EMAIL}`} className="contact-card-value" style={{ color: "var(--kaash-gold)" }}>{STORE_EMAIL}</a>
            </div>
            <div className="contact-card">
              <div className="contact-card-icon">🕐</div>
              <div className="contact-card-label">Hours</div>
              <div className="contact-card-value" style={{ fontSize: 14 }}>Mon–Sat: 10am – 8pm<br />Sunday: 11am – 6pm</div>
            </div>
          </div>

          <div className="contact-btns">
            <a className="btn-wa" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Kaash! I'd like to get in touch.")}`} target="_blank" rel="noreferrer">
              <IconWA /> Chat on WhatsApp
            </a>
            <a className="btn-wa" href={WHATSAPP_COMMUNITY} target="_blank" rel="noreferrer" style={{ background: "#128C7E" }}>
              <IconWA /> Join WhatsApp Community
            </a>
            <a className="btn-ig" href={getIGLink()} target="_blank" rel="noreferrer">
              <IconIG /> Follow & DM on Instagram
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── ADMIN PAGE ───────────────────────────────────────────────────────
const EMPTY_FORM = { name: "", category: "Co-ord Sets", price: "", originalPrice: "", fabric: "", description: "", sizes: [], images: [], video: null, isNew: false, isSale: false };

function AdminPage({ products, setProducts }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState("");
  const imgInputRef = useRef();
  const videoInputRef = useRef();

  const flash = (m) => { setMsg(m); setTimeout(() => setMsg(""), 2500); };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setForm(f => ({ ...f, images: [...f.images, ev.target.result] }));
      };
      reader.readAsDataURL(file);
    });
  };

  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setForm(f => ({ ...f, video: ev.target.result }));
    reader.readAsDataURL(file);
  };

  const toggleSize = (s) => {
    setForm(f => ({ ...f, sizes: f.sizes.includes(s) ? f.sizes.filter(x => x !== s) : [...f.sizes, s] }));
  };

  const handleSave = () => {
    if (!form.name.trim() || !form.price || form.images.length === 0) { flash("⚠ Please fill in name, price & at least one image."); return; }
    if (editingId !== null) {
      const updated = products.map(p => p.id === editingId ? { ...p, ...form, price: Number(form.price), originalPrice: Number(form.originalPrice) || Number(form.price) } : p);
      setProducts(updated); saveProducts(updated);
      flash("✓ Product updated!");
    } else {
      const newProd = { ...form, id: Date.now(), price: Number(form.price), originalPrice: Number(form.originalPrice) || Number(form.price) };
      const updated = [newProd, ...products];
      setProducts(updated); saveProducts(updated);
      flash("✓ Product added!");
    }
    setForm(EMPTY_FORM); setEditingId(null);
  };

  const handleEdit = (p) => {
    setForm({ name: p.name, category: p.category, price: String(p.price), originalPrice: String(p.originalPrice || ""), fabric: p.fabric, description: p.description, sizes: [...p.sizes], images: [...p.images], video: p.video || null, isNew: p.isNew, isSale: p.isSale });
    setEditingId(p.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this product?")) return;
    const updated = products.filter(p => p.id !== id);
    setProducts(updated); saveProducts(updated);
    flash("✓ Product deleted.");
  };

  return (
    <div className="admin-wrap fade-in">
      <div className="admin-header">
        <h1>Kaash Admin</h1>
        <span style={{ fontSize: 13, color: "var(--kaash-gold)", fontStyle: "italic" }}>Manage your products</span>
      </div>
      <div className="admin-body">
        {msg && <div className="admin-notice">{msg}</div>}
        <div className="admin-grid">
          {/* FORM */}
          <div className="admin-form">
            <h3>{editingId ? "Edit Product" : "Add New Product"}</h3>

            <div className="form-group">
              <label className="form-label">Product Name *</label>
              <input className="form-input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Ivory Embroidered Co-ord Set" />
            </div>

            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-input" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                {CATEGORIES.filter(c => c !== "All").map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="form-group" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div>
                <label className="form-label">Price (₹) *</label>
                <input className="form-input" type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} placeholder="4999" />
              </div>
              <div>
                <label className="form-label">Original Price (₹)</label>
                <input className="form-input" type="number" value={form.originalPrice} onChange={e => setForm(f => ({ ...f, originalPrice: e.target.value }))} placeholder="6500" />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Fabric Details</label>
              <input className="form-input" value={form.fabric} onChange={e => setForm(f => ({ ...f, fabric: e.target.value }))} placeholder="e.g. Pure Georgette with Chikankari Embroidery" />
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea className="form-textarea" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Describe this piece..." />
            </div>

            <div className="form-group">
              <label className="form-label">Available Sizes (check all that apply)</label>
              <div className="sizes-check">
                {SIZES.map(s => (
                  <button key={s} className={`size-check-btn ${form.sizes.includes(s) ? "checked" : ""}`} onClick={() => toggleSize(s)}>{s}</button>
                ))}
              </div>
              <p style={{ fontSize: 11, color: "var(--kaash-muted)", marginTop: 8 }}>Unchecked sizes will show as Sold Out on the product page.</p>
            </div>

            <div className="form-group">
              <label className="form-label">Product Images *</label>
              <div className="img-upload-area" onClick={() => imgInputRef.current?.click()}>
                <p>📷 Click to upload images (JPG, PNG, WEBP)</p>
                <p style={{ fontSize: 11, marginTop: 4 }}>You can select multiple images at once</p>
              </div>
              <input ref={imgInputRef} type="file" accept="image/*" multiple style={{ display: "none" }} onChange={handleImageUpload} />
              {form.images.length > 0 && (
                <div className="img-preview-row">
                  {form.images.map((img, i) => (
                    <div key={i} className="img-preview-item">
                      <img src={img} alt={`preview-${i}`} />
                      <button className="img-remove" onClick={() => setForm(f => ({ ...f, images: f.images.filter((_, j) => j !== i) }))}>✕</button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Product Video (optional)</label>
              <div className="img-upload-area" onClick={() => videoInputRef.current?.click()}>
                <p>🎬 {form.video ? "Video uploaded ✓ — click to replace" : "Click to upload video"}</p>
              </div>
              <input ref={videoInputRef} type="file" accept="video/*" style={{ display: "none" }} onChange={handleVideoUpload} />
            </div>

            <div className="form-group">
              <label className="form-label">Tags</label>
              <div className="toggle-sale-new">
                <button className={`toggle-btn ${form.isNew ? "on" : ""}`} onClick={() => setForm(f => ({ ...f, isNew: !f.isNew }))}>
                  {form.isNew ? "✓" : "+"} New Arrival
                </button>
                <button className={`toggle-btn ${form.isSale ? "on" : ""}`} onClick={() => setForm(f => ({ ...f, isSale: !f.isSale }))}>
                  {form.isSale ? "✓" : "+"} On Sale
                </button>
              </div>
            </div>

            <button className="save-btn" onClick={handleSave}>{editingId ? "Update Product" : "Add Product"}</button>
            {editingId && <button className="cancel-btn" onClick={() => { setForm(EMPTY_FORM); setEditingId(null); }}>Cancel Edit</button>}
          </div>

          {/* PRODUCT LIST */}
          <div className="admin-products">
            <h3 style={{ fontFamily: "Borel, cursive", fontSize: 24, color: "var(--kaash-dark)", marginBottom: 24 }}>
              All Products ({products.length})
            </h3>
            {products.length === 0 && <p style={{ color: "var(--kaash-muted)", fontStyle: "italic" }}>No products yet. Add your first product.</p>}
            {products.map(p => (
              <div key={p.id} className="admin-product-row">
                <img className="admin-product-img" src={p.images[0]} alt={p.name} />
                <div className="admin-product-info">
                  <div className="admin-product-name">{p.name}</div>
                  <div className="admin-product-meta">{p.category} · ₹{p.price.toLocaleString("en-IN")} · Sizes: {p.sizes.join(", ") || "None"}</div>
                  <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                    {p.isNew && <span style={{ fontSize: 10, letterSpacing: 1, padding: "2px 8px", background: "var(--kaash-dark)", color: "var(--kaash-cream)" }}>NEW</span>}
                    {p.isSale && <span style={{ fontSize: 10, letterSpacing: 1, padding: "2px 8px", background: "var(--kaash-gold)", color: "var(--kaash-dark)" }}>SALE</span>}
                  </div>
                </div>
                <div className="admin-product-actions">
                  <button className="btn-edit" onClick={() => handleEdit(p)}>Edit</button>
                  <button className="btn-delete" onClick={() => handleDelete(p.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── FOOTER ───────────────────────────────────────────────────────────
function Footer({ setPage }) {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div className="footer-brand-name font-brand">Kaash</div>
          <p className="footer-tagline">Celebrating the art of Indian textiles.<br />Made with love, worn with pride.</p>
          <div className="social-links" style={{ marginTop: 32 }}>
            <a className="social-link" href={getIGLink()} target="_blank" rel="noreferrer" title="Instagram"><IconIG /></a>
            <a className="social-link" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" title="WhatsApp"><IconWA /></a>
          </div>
        </div>
        <div>
          <div className="footer-col-title">Shop</div>
          {CATEGORIES.filter(c => c !== "All").map(c => (
            <span key={c} className="footer-link" onClick={() => setPage("shop")}>{c}</span>
          ))}
        </div>
        <div>
          <div className="footer-col-title">Info</div>
          <span className="footer-link" onClick={() => setPage("about")}>Our Story</span>
          <span className="footer-link" onClick={() => setPage("contact")}>Contact</span>
          <a className="footer-link" href={getIGLink()} target="_blank" rel="noreferrer">Instagram</a>
          <a className="footer-link" href={WHATSAPP_COMMUNITY} target="_blank" rel="noreferrer">WhatsApp Community</a>
        </div>
        <div>
          <div className="footer-col-title">Contact</div>
          <span className="footer-link">{STORE_PHONE}</span>
          <a className="footer-link" href={`mailto:${STORE_EMAIL}`}>{STORE_EMAIL}</a>
          <span className="footer-link">Mumbai, Maharashtra</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2025 Kaash. All rights reserved.</span>
        <span style={{ fontStyle: "italic" }}>Handcrafted with ♥ in India</span>
      </div>
    </footer>
  );
}

// ── APP ──────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [products, setProducts] = useState(loadProducts);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [adminMode, setAdminMode] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [page]);

  return (
    <>
      <style>{css}</style>
      <Nav page={page} setPage={setPage} adminMode={adminMode} setAdminMode={setAdminMode} />

      {page === "home" && <HomePage products={products} setPage={setPage} setSelectedProduct={setSelectedProduct} />}
      {page === "shop" && <ShopPage products={products} setPage={setPage} setSelectedProduct={setSelectedProduct} />}
      {page === "product" && selectedProduct && <ProductPage product={selectedProduct} setPage={setPage} />}
      {page === "about" && <AboutPage />}
      {page === "contact" && <ContactPage />}
      {page === "admin" && <AdminPage products={products} setProducts={setProducts} />}

      {page !== "admin" && <Footer setPage={setPage} />}
    </>
  );
}

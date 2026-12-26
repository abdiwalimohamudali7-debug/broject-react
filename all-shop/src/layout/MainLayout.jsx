import React from "react";
import Navbar from "../components/Navbar";
import Header from "../components/Header";
import Section from "../components/Section";
import Footer from "../components/Footer";

const ALL_STYLES = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
  body {
    font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    background: #f8fafc;
    color: #0f172a;
    line-height: 1.5;
    overflow-x: hidden;
  }
  a { color: inherit; text-decoration: none; }
  button, input { font-family: inherit; }

  .all-app { min-height: 100vh; display: flex; flex-direction: column; width: 100%; overflow-x: hidden; }
  .all-main { flex: 1; width: 100%; }
  .all-wrap { max-width: 1280px; width: 100%; margin: 0 auto; padding: 0 14px; }
  @media (min-width: 640px) { .all-wrap { padding: 0 20px; } }

  /* NAVBAR */
  .all-nav { position: sticky; top: 0; z-index: 90; background: #ffffff; border-bottom: 1px solid #e2e8f0; box-shadow: 0 1px 3px rgba(15, 23, 42, 0.05); }
  .all-nav-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 0; }
  .all-brand { display: inline-flex; align-items: center; gap: 8px; font-size: 20px; font-weight: 800; letter-spacing: -0.02em; flex-shrink: 0; }
  .all-logo {  background: #ea580c; color: #ffffff; padding: 3px 8px; margin-left: 0px; border-radius: 11px; }
  .all-brand-sub { color: #0f172a; font-size: 17px; font-weight: 700; }

  .all-search { order: 3; flex: 1 1 100%; max-width: 100%; }
  .all-search input {
    width: 100%;
    padding: 9px 15px;
    font-size: 14px;
    border: 1px solid #cbd5e1;
    border-radius: 999px;
    background: #f8fafc;
    color: #0f172a;
    outline: none;
  }
  .all-search input:focus { border-color: #f97316; background: #ffffff; box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.15); }

  .all-nav-links { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: 14px; font-weight: 600; }
  .all-nav-link { padding: 6px 12px; border-radius: 8px; color: #475569; transition: 0.15s ease; white-space: nowrap; }
  .all-nav-link:hover { color: #ea580c; background: #fff7ed; }
  .all-nav-link.active { background: #fff7ed; color: #ea580c; }
  .all-cart-btn { padding: 7px 14px; border-radius: 999px; background: #ea580c; color: #ffffff; font-weight: 700; font-size: 13px; transition: 0.15s ease; white-space: nowrap; }
  .all-cart-btn:hover { background: #c2410c; }

  /* MOBILE MENU BAR */
  .all-desktop-only { display: none; }
  .all-mobile-only { order: 2; display: flex; align-items: center; gap: 8px; }
  .all-menu-btn {
    width: 38px;
    height: 36px;
    border-radius: 8px;
    border: 1px solid #cbd5e1;
    background: #f8fafc;
    color: #0f172a;
    font-size: 18px;
    font-weight: 700;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .all-menu-btn:hover { background: #fff7ed; border-color: #fb923c; color: #ea580c; }
  .all-mobile-menu {
    background: #ffffff;
    border-top: 1px solid #e2e8f0;
    padding: 8px 0 12px;
  }
  .all-mobile-menu-list { display: flex; flex-direction: column; gap: 4px; }
  .all-mobile-link {
    padding: 9px 12px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 600;
    color: #334155;
  }
  .all-mobile-link.active, .all-mobile-link:hover {
    background: #fff7ed;
    color: #ea580c;
  }

  @media (min-width: 768px) {
    .all-mobile-only, .all-mobile-menu { display: none; }
    .all-desktop-only { display: flex; order: 3; }
    .all-nav-row { gap: 14px; padding: 12px 0; }
    .all-search { order: 2; flex: 1 1 auto; max-width: 340px; }
  }

  /* HEADER HERO (FreshMart Inspired Layout) */
  .all-hero {
    background: linear-gradient(135deg, #f0fdf4 0%, #fff7ed 55%, #ffffff 100%);
    color: #0f172a;
    border-bottom: 1px solid #e2e8f0;
  }
  .all-hero-row {
    display: grid;
    grid-template-columns: 1fr;
    gap: 24px;
    padding: 28px 0 24px;
    align-items: center;
  }
  @media (min-width: 768px) {
    .all-hero-row {
      grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
      gap: 36px;
      padding: 40px 0 32px;
    }
  }
  .all-hero-copy { min-width: 0; }
  .all-pill-badge {
    display: inline-block;
    background: #dcfce7;
    color: #15803d;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.04em;
    padding: 5px 12px;
    border-radius: 999px;
    margin-bottom: 12px;
  }
  .all-hero h1 {
    font-size: 28px;
    font-weight: 800;
    line-height: 1.15;
    letter-spacing: -0.02em;
    color: #0f172a;
    margin-bottom: 12px;
  }
  @media (min-width: 640px) { .all-hero h1 { font-size: 36px; } }
  @media (min-width: 1024px) { .all-hero h1 { font-size: 42px; } }
  .all-hero h1 span { color: #16a34a; }

  .all-hero p {
    color: #475569;
    font-size: 14px;
    max-width: 540px;
  }
  @media (min-width: 768px) { .all-hero p { font-size: 15px; } }

  .all-hero-actions {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 18px;
  }
  @media (min-width: 480px) {
    .all-hero-actions { flex-direction: row; flex-wrap: wrap; gap: 12px; }
  }
  .all-btn-primary-hero {
    padding: 10px 20px;
    border-radius: 8px;
    background: #16a34a;
    color: #ffffff;
    font-weight: 700;
    font-size: 14px;
    text-align: center;
    box-shadow: 0 4px 12px rgba(22, 163, 74, 0.22);
    transition: 0.15s ease;
  }
  .all-btn-primary-hero:hover { background: #15803d; }

  .all-btn-outline-hero {
    padding: 10px 20px;
    border-radius: 8px;
    background: #ffffff;
    border: 1px solid #cbd5e1;
    color: #1e293b;
    font-weight: 600;
    font-size: 14px;
    text-align: center;
    transition: 0.15s ease;
  }
  .all-btn-outline-hero:hover { border-color: #ea580c; color: #ea580c; }

  .all-hero-perks {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    margin-top: 20px;
  }
  @media (min-width: 640px) {
    .all-hero-perks { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
  }
  .all-perk-item {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    padding: 9px 10px;
    display: flex;
    flex-direction: column;
  }
  .all-perk-item strong { font-size: 13px; font-weight: 800; color: #0f172a; }
  .all-perk-item span { font-size: 11px; color: #64748b; }

  .all-hero-media {
    width: 100%;
    height: 230px;
    border-radius: 16px;
    overflow: hidden;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    box-shadow: 0 12px 26px rgba(15, 23, 42, 0.1);
  }
  @media (min-width: 640px) { .all-hero-media { height: 280px; } }
  @media (min-width: 768px) { .all-hero-media { height: 320px; } }
  .all-hero-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  /* SECTION & TOOLBAR */
  .all-section { padding: 24px 0 36px; }
  @media (min-width: 768px) { .all-section { padding: 32px 0 44px; } }
  .all-toolbar { display: flex; flex-direction: column; gap: 12px; margin-bottom: 20px; }
  @media (min-width: 768px) { .all-toolbar { flex-direction: row; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 24px; } }
  .all-tabs { display: flex; flex-wrap: wrap; gap: 8px; }
  .all-tab { padding: 6px 14px; border-radius: 999px; font-size: 13px; font-weight: 600; border: 1px solid #e2e8f0; background: #ffffff; color: #475569; cursor: pointer; transition: 0.15s ease; }
  @media (min-width: 640px) { .all-tab { padding: 7px 16px; font-size: 14px; } }
  .all-tab:hover { border-color: #fb923c; color: #ea580c; }
  .all-tab.active { background: #ea580c; color: #ffffff; border-color: #ea580c; }
  .all-count { font-size: 13px; color: #64748b; }

  /* Mobile Horizontal Scroll for Category Tabs */
  @media (max-width: 767px) {
    .all-tabs {
      flex-wrap: nowrap;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
      padding-bottom: 4px;
      gap: 8px;
    }
    .all-tabs::-webkit-scrollbar {
      display: none;
    }
    .all-tab {
      flex-shrink: 0;
      white-space: nowrap;
    }
  }

  /* PRODUCT GRID & CARDS */
  .all-grid { display: grid; grid-template-columns: repeat(1, minmax(0, 1fr)); gap: 14px; }
  @media (min-width: 480px) { .all-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; } }
  @media (min-width: 768px) { .all-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; } }
  @media (min-width: 1024px) { .all-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px; } }

  .all-card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04); display: flex; flex-direction: column; min-width: 0; transition: box-shadow 0.15s ease; }
  .all-card:hover { box-shadow: 0 6px 16px rgba(15, 23, 42, 0.08); }
  .all-img-box { position: relative; height: 165px; background: #f1f5f9; }
  @media (min-width: 640px) { .all-img-box { height: 180px; } }
  .all-img-box img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .all-img-box img.soldout { opacity: 0.5; filter: grayscale(100%); }
  .all-badge-cat { position: absolute; top: 8px; left: 8px; background: rgba(255, 255, 255, 0.92); color: #334155; font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 4px; max-width: 55%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .all-badge-stock { position: absolute; top: 8px; right: 8px; background: #059669; color: #ffffff; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 4px; white-space: nowrap; }
  .all-badge-stock.empty { background: #dc2626; }

  .all-card-content { flex: 1; padding: 14px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; }
  .all-card-title { font-size: 15px; font-weight: 700; color: #1e293b; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .all-card-meta { display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-top: 4px; }
  .all-card-price { font-size: 17px; font-weight: 800; color: #ea580c; }
  .all-card-sold { font-size: 12px; color: #94a3b8; white-space: nowrap; }

  .all-add-btn { width: 100%; padding: 9px 12px; border-radius: 8px; border: none; font-size: 13px; font-weight: 600; background: #ea580c; color: #ffffff; cursor: pointer; transition: 0.15s ease; }
  @media (min-width: 640px) { .all-add-btn { font-size: 14px; } }
  .all-add-btn:hover:not(:disabled) { background: #c2410c; }
  .all-add-btn:disabled { background: #e2e8f0; color: #94a3b8; cursor: not-allowed; }

  /* STORE INVENTORY */
  .all-page-head { display: flex; flex-direction: column; gap: 12px; margin-bottom: 20px; }
  @media (min-width: 640px) { .all-page-head { flex-direction: row; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 24px; } }
  .all-page-title { font-size: 20px; font-weight: 700; color: #0f172a; }
  @media (min-width: 640px) { .all-page-title { font-size: 24px; } }
  .all-page-sub { font-size: 13px; color: #64748b; margin-top: 2px; }
  @media (min-width: 640px) { .all-page-sub { font-size: 14px; } }
  .all-btn-primary { display: inline-block; padding: 9px 16px; border-radius: 8px; background: #ea580c; color: #ffffff; font-size: 13px; font-weight: 600; border: none; cursor: pointer; text-align: center; }
  @media (min-width: 640px) { .all-btn-primary { font-size: 14px; } }
  .all-btn-primary:hover { background: #c2410c; }

  .all-stats-grid { display: grid; grid-template-columns: repeat(1, minmax(0, 1fr)); gap: 12px; margin-bottom: 24px; }
  @media (min-width: 640px) { .all-stats-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin-bottom: 32px; } }
  .all-stat-card { background: #ffffff; padding: 16px; border-radius: 12px; border: 1px solid #e2e8f0; box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04); }
  @media (min-width: 640px) { .all-stat-card { padding: 20px; } }
  .all-stat-card.green { border-color: #a7f3d0; }
  .all-stat-card.orange { border-color: #fed7aa; }
  .all-stat-label { font-size: 11px; font-weight: 600; text-transform: uppercase; color: #64748b; }
  .all-stat-label.green { color: #059669; }
  .all-stat-label.orange { color: #ea580c; }
  .all-stat-num { font-size: 24px; font-weight: 800; color: #0f172a; margin-top: 4px; }
  @media (min-width: 640px) { .all-stat-num { font-size: 30px; } }
  .all-stat-num.green { color: #047857; }
  .all-stat-num.orange { color: #ea580c; }
  .all-stat-hint { font-size: 12px; color: #94a3b8; margin-top: 4px; }

  .all-table-card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow-x: auto; -webkit-overflow-scrolling: touch; box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04); }
  .all-table { width: 100%; min-width: 660px; border-collapse: collapse; text-align: left; font-size: 13px; }
  @media (min-width: 640px) { .all-table { font-size: 14px; } }
  .all-table thead { background: #f8fafc; border-bottom: 1px solid #e2e8f0; color: #475569; font-weight: 600; }
  .all-table th, .all-table td { padding: 10px 12px; }
  @media (min-width: 640px) { .all-table th, .all-table td { padding: 12px 16px; } }
  .all-table tbody tr { border-bottom: 1px solid #f1f5f9; }
  .all-table tbody tr:hover { background: #f8fafc; }
  .all-td-flex { display: flex; align-items: center; gap: 10px; font-weight: 600; color: #1e293b; }
  .all-td-flex img { width: 34px; height: 34px; border-radius: 6px; object-fit: cover; flex-shrink: 0; }
  .all-status-ok { padding: 4px 10px; border-radius: 999px; font-size: 11px; font-weight: 600; background: #ecfdf5; color: #047857; white-space: nowrap; }
  .all-status-no { padding: 4px 10px; border-radius: 999px; font-size: 11px; font-weight: 600; background: #fef2f2; color: #dc2626; white-space: nowrap; }

  /* CART & ORDERS */
  .all-empty-box { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 32px 20px; text-align: center; }
  .all-empty-box p { color: #64748b; margin-bottom: 16px; font-size: 14px; }

  .all-cart-layout { display: grid; grid-template-columns: 1fr; gap: 20px; }
  @media (min-width: 1024px) { .all-cart-layout { grid-template-columns: 2fr 1fr; gap: 24px; } }
  .all-cart-list { display: flex; flex-direction: column; gap: 12px; }
  .all-cart-row { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px; display: flex; flex-direction: column; align-items: stretch; gap: 12px; }
  @media (min-width: 540px) { .all-cart-row { flex-direction: row; align-items: center; justify-content: space-between; padding: 16px; } }
  .all-cart-prod { display: flex; align-items: center; gap: 12px; min-width: 0; }
  .all-cart-prod img { width: 58px; height: 58px; border-radius: 8px; object-fit: cover; flex-shrink: 0; }
  .all-qty-box { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
  @media (min-width: 540px) { .all-qty-box { justify-content: flex-start; } }
  .all-qty-btn { width: 32px; height: 32px; border-radius: 8px; border: 1px solid #cbd5e1; background: #ffffff; font-weight: 700; cursor: pointer; }
  .all-qty-btn:hover:not(:disabled) { background: #f1f5f9; }
  .all-qty-btn:disabled { opacity: 0.4; cursor: not-allowed; }
  .all-qty-val { width: 28px; text-align: center; font-weight: 700; }
  .all-remove-btn { margin-left: 6px; background: none; border: none; color: #dc2626; font-size: 12px; font-weight: 600; cursor: pointer; }
  .all-remove-btn:hover { text-decoration: underline; }

  .all-checkout-form { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px; align-self: start; }
  @media (min-width: 640px) { .all-checkout-form { padding: 24px; } }
  .all-checkout-form h3 { font-size: 17px; font-weight: 700; color: #0f172a; margin-bottom: 14px; }
  .all-total-line { display: flex; justify-content: space-between; align-items: center; font-size: 14px; color: #475569; border-bottom: 1px solid #e2e8f0; padding-bottom: 12px; margin-bottom: 14px; }
  .all-total-val { font-size: 20px; font-weight: 800; color: #ea580c; }
  .all-input-group { margin-bottom: 12px; }
  .all-input-group label { display: block; font-size: 12px; font-weight: 600; color: #334155; margin-bottom: 4px; }
  .all-input-group input { width: 100%; padding: 9px 12px; font-size: 14px; border: 1px solid #cbd5e1; border-radius: 8px; outline: none; }
  .all-input-group input:focus { border-color: #f97316; }
  .all-err { font-size: 12px; color: #dc2626; font-weight: 600; margin-bottom: 12px; }

  .all-orders-list { display: flex; flex-direction: column; gap: 14px; }
  .all-order-card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04); }
  @media (min-width: 640px) { .all-order-card { padding: 20px; } }
  .all-order-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; border-bottom: 1px solid #f1f5f9; padding-bottom: 12px; margin-bottom: 12px; }
  .all-order-id { font-size: 12px; font-weight: 700; color: #ea580c; background: #fff7ed; padding: 4px 10px; border-radius: 6px; }
  .all-order-items { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #475569; }
  @media (min-width: 640px) { .all-order-items { font-size: 14px; } }
  .all-order-item { display: flex; justify-content: space-between; gap: 10px; }

  /* FOOTER */
  .all-footer { background: #0f172a; color: #cbd5e1; margin-top: auto; }
  .all-footer-grid { display: grid; grid-template-columns: 1fr; gap: 20px; padding: 28px 14px; font-size: 14px; }
  @media (min-width: 640px) { .all-footer-grid { padding: 32px 20px; } }
  @media (min-width: 768px) { .all-footer-grid { grid-template-columns: repeat(3, 1fr); gap: 24px; } }
  .all-footer h3 { color: #ffffff; font-size: 18px; font-weight: 800; margin-bottom: 8px; }
  .all-footer h4 { color: #ffffff; font-weight: 700; margin-bottom: 8px; }
  .all-footer ul { list-style: none; }
  .all-footer li { margin-bottom: 6px; font-size: 13px; }
  .all-footer a:hover { color: #fb923c; }
  .all-footer-bottom { border-top: 1px solid #1e293b; padding: 14px 16px; text-align: center; font-size: 12px; color: #64748b; }

  .all-toast { position: fixed; bottom: 16px; right: 16px; left: 16px; z-index: 50; background: #0f172a; color: #ffffff; font-size: 12px; font-weight: 600; padding: 10px 14px; border-radius: 12px; text-align: center; box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2); }
  @media (min-width: 640px) { .all-toast { left: auto; bottom: 20px; right: 20px; text-align: left; padding: 10px 16px; } }
`;

export default function MainLayout({
  currentPage,
  navigate,
  products,
  selectedCategory,
  setSelectedCategory,
  search,
  setSearch,
  cart,
  addToCart,
  updateCartQty,
  removeFromCart,
  placeOrder,
  orders,
  cartCount,
  toast,
}) {
  return (
    <div className="all-app">
      <style>{ALL_STYLES}</style>

      <Navbar
        currentPage={currentPage}
        navigate={navigate}
        search={search}
        setSearch={setSearch}
        cartCount={cartCount}
      />

      {toast && <div className="all-toast">{toast}</div>}

      {currentPage === "home" && (
        <Header
          navigate={navigate}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
      )}

      <main className="all-main">
        <Section
          currentPage={currentPage}
          navigate={navigate}
          products={products}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          search={search}
          cart={cart}
          addToCart={addToCart}
          updateCartQty={updateCartQty}
          removeFromCart={removeFromCart}
          placeOrder={placeOrder}
          orders={orders}
        />
      </main>

      <Footer navigate={navigate} />
    </div>
  );
}
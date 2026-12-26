import React, { useState } from "react";

export default function Navbar({
  currentPage = "home",
  navigate = () => {},
  search = "",
  setSearch = () => {},
  cartCount = 0,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (e, page) => {
    e.preventDefault();
    navigate(page);
    setMenuOpen(false);
  };

  return (
    <nav className="all-nav">
      <div className="all-wrap all-nav-row">
        <a href="#home" onClick={(e) => handleNav(e, "home")} className="all-brand">
          <span className="all-logo">ADAANI</span>
          <span className="all-brand-sub">Shop</span>
        </a>

        <div className="all-search">
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              if (currentPage !== "home" && currentPage !== "products") {
                navigate("products");
              }
            }}
            placeholder="Raadi 40-ka alaab ee dukaanka..."
          />
        </div>

        {/* Desktop Links */}
        <div className="all-nav-links all-desktop-only">
          <a
            href="#home"
            onClick={(e) => handleNav(e, "home")}
            className={`all-nav-link ${currentPage === "home" ? "active" : ""}`}
          >
            Home
          </a>
          <a
            href="#products"
            onClick={(e) => handleNav(e, "products")}
            className={`all-nav-link ${currentPage === "products" ? "active" : ""}`}
          >
            Products
          </a>
          <a
            href="#store"
            onClick={(e) => handleNav(e, "store")}
            className={`all-nav-link ${currentPage === "store" ? "active" : ""}`}
          >
            Store
          </a>
          <a
            href="#orders"
            onClick={(e) => handleNav(e, "orders")}
            className={`all-nav-link ${currentPage === "orders" ? "active" : ""}`}
          >
            Orders
          </a>
          <a href="#cart" onClick={(e) => handleNav(e, "cart")} className="all-cart-btn">
            Cart ({cartCount})
          </a>
        </div>

        {/* Mobile Cart + Menu Bar Button */}
        <div className="all-mobile-only">
          <a href="#cart" onClick={(e) => handleNav(e, "cart")} className="all-cart-btn">
            Cart ({cartCount})
          </a>
          <button
            type="button"
            className="all-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="all-mobile-menu">
          <div className="all-wrap all-mobile-menu-list">
            <a
              href="#home"
              onClick={(e) => handleNav(e, "home")}
              className={`all-mobile-link ${currentPage === "home" ? "active" : ""}`}
            >
              Home
            </a>
            <a
              href="#products"
              onClick={(e) => handleNav(e, "products")}
              className={`all-mobile-link ${currentPage === "products" ? "active" : ""}`}
            >
              Products
            </a>
            <a
              href="#store"
              onClick={(e) => handleNav(e, "store")}
              className={`all-mobile-link ${currentPage === "store" ? "active" : ""}`}
            >
              Store
            </a>
            <a
              href="#orders"
              onClick={(e) => handleNav(e, "orders")}
              className={`all-mobile-link ${currentPage === "orders" ? "active" : ""}`}
            >
              Orders
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
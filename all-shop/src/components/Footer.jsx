import React from "react";

export default function Footer({ navigate }) {
  return (
    <footer className="all-footer">
      <div className="all-wrap all-footer-grid">
        <div>
          <h3>
            <span style={{ color: "#fb923c" }}>ALL</span> Shop
          </h3>
          <p style={{ color: "#94a3b8", fontSize: 12 }}>
            Suuqa casriga ah ee ALL — 40 alaab oo u qaybsan Electronics, Fashion, Home, Beauty, iyo Sports, lehna nidaam bakhaar oo toos ah.
          </p>
        </div>

        <div>
          <h4>Links Degdeg ah</h4>
          <ul>
            <li>
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("home");
                }}
              >
                Home (#home)
              </a>
            </li>
            <li>
              <a
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("products");
                }}
              >
                Products (#products)
              </a>
            </li>
            <li>
              <a
                href="#store"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("store");
                }}
              >
                Store / Bakhaarka (#store)
              </a>
            </li>
            <li>
              <a
                href="#orders"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("orders");
                }}
              >
                Orders (#orders)
              </a>
            </li>
            <li>
              <a
                href="#cart"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("cart");
                }}
              >
                Cart (#cart)
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4>Xogta Bakhaarka</h4>
          <p style={{ color: "#94a3b8", fontSize: 12 }}>Shey walba wuxuu ka bilaabmaa: 10 xabbo</p>
          <p style={{ color: "#94a3b8", fontSize: 12, marginTop: 4 }}>Wadarta alaabta: 40 nooc (400 xabbo)</p>
        </div>
      </div>

      <div className="all-footer-bottom">
        © 2026 ALL Shop Marketplace. Xuquuqda oo dhan way dhowran tahay.
      </div>
    </footer>
  );
}
import React from "react";

export default function Header({ navigate }) {
  return (
    <header className="all-hero">
      <div className="all-wrap all-hero-row">
        {/* Bidix: Qoraalka & Badhamada Suuqa Qudaarta */}
        <div className="all-hero-copy">
          <span className="all-pill-badge">SUUQA QUDAARTA • Fresh Produce Market</span>
          <h1>
            SUUQA XOOLAHA  &amp; <span> ADAANI SHOP</span>
          </h1>
          <p>
            Soo hel 40-ka alaab ee ugu fiican ee suuqa casriga ah ee adaani, oo u qaybsan Electronics, Fashion, Home, Beauty, iyo Sports. Waxaad ka heli kartaa alaabo tayo sare leh oo leh nidaam casri ah .
          </p>

          <div className="all-hero-actions">
            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                navigate("products");
              }}
              className="all-btn-primary-hero"
            >
              Daawo Qudaarta (40)
            </a>
            <a
              href="#store"
              onClick={(e) => {
                e.preventDefault();
                navigate("store");
              }}
              className="all-btn-outline-hero"
            >
              Eeg Bakhaarka (Store)
            </a>
          </div>
        </div>

        {/* Midig: Hal Sawir oo Suuq Qudaar ah */}
        <div className="all-hero-media">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900&q=80"
            alt="Suuqa Qudaarta"
            className="all-hero-img"
          />
        </div>
      </div>
    </header>
  );
}
import React, { useState } from "react";
import { CATEGORIES } from "../assets/productsData";

export default function Section({
  currentPage,
  navigate,
  products,
  selectedCategory,
  setSelectedCategory,
  search,
  cart,
  addToCart,
  updateCartQty,
  removeFromCart,
  placeOrder,
  orders,
}) {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [formError, setFormError] = useState("");

  const filteredProducts = products.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalInitialStock = products.length * 10;
  const totalRemainingStock = products.reduce((sum, item) => sum + item.stock, 0);
  const totalSoldItems = products.reduce((sum, item) => sum + item.sold, 0);

  if (currentPage === "store") {
    return (
      <section className="all-section">
        <div className="all-wrap">
          <div className="all-page-head">
            <div>
              <h2 className="all-page-title">Bakhaarka Dukaanka (Store Inventory)</h2>
              <p className="all-page-sub">
                Shey kasta wuxuu ku bilaabmaa 10 xabbo. Halkan kala soco inta taalla iyo inta la iibiyay.
              </p>
            </div>
            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                navigate("products");
              }}
              className="all-btn-primary"
            >
              Ku laabo Alaabta
            </a>
          </div>

          <div className="all-stats-grid">
            <div className="all-stat-card">
              <p className="all-stat-label">Wadarta Guud ee Bakhaarka</p>
              <p className="all-stat-num">{totalInitialStock} xabbo</p>
              <p className="all-stat-hint">40 nooc × 10 xabbo midkiiba</p>
            </div>

            <div className="all-stat-card green">
              <p className="all-stat-label green">Inta Hadda Taalla (In Stock)</p>
              <p className="all-stat-num green">{totalRemainingStock} xabbo</p>
              <p className="all-stat-hint">Alaabta diyaarka u ah iibka</p>
            </div>

            <div className="all-stat-card orange">
              <p className="all-stat-label orange">Inta La Iibiyay (Sold)</p>
              <p className="all-stat-num orange">{totalSoldItems} xabbo</p>
              <p className="all-stat-hint">Alaabta macaamiishu dalbadeen</p>
            </div>
          </div>

          <div className="all-table-card">
            <table className="all-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Magaca Alaabta</th>
                  <th>Qaybta</th>
                  <th>Qiimaha</th>
                  <th style={{ textAlign: "center" }}>Tiradii Hore</th>
                  <th style={{ textAlign: "center", color: "#047857" }}>Inta Taalla (Stock)</th>
                  <th style={{ textAlign: "center", color: "#ea580c" }}>Inta La Iibiyay (Sold)</th>
                  <th style={{ textAlign: "right" }}>Xaaladda</th>
                </tr>
              </thead>
              <tbody>
                {products.map((item) => (
                  <tr key={item.id}>
                    <td style={{ color: "#94a3b8", fontWeight: 600 }}>{item.id}</td>
                    <td>
                      <div className="all-td-flex">
                        <img src={item.image} alt={item.name} />
                        <span>{item.name}</span>
                      </div>
                    </td>
                    <td style={{ color: "#64748b" }}>{item.category}</td>
                    <td style={{ fontWeight: 600 }}>${item.price}</td>
                    <td style={{ textAlign: "center", color: "#64748b" }}>10</td>
                    <td style={{ textAlign: "center", fontWeight: 700, color: "#047857" }}>{item.stock}</td>
                    <td style={{ textAlign: "center", fontWeight: 700, color: "#ea580c" }}>{item.sold}</td>
                    <td style={{ textAlign: "right" }}>
                      {item.stock > 0 ? (
                        <span className="all-status-ok">Available ({item.stock})</span>
                      ) : (
                        <span className="all-status-no">Out of Stock</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    );
  }

  if (currentPage === "cart") {
    const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    const handleCheckout = (e) => {
      e.preventDefault();
      if (!customerName.trim()) {
        setFormError("Fadlan gali magacaaga.");
        return;
      }
      if (!/^61\d{7}$/.test(customerPhone.trim())) {
        setFormError("Fadlan gali lambar sax ah oo ka bilaabma 61 (9 lambar, tusaale: 615000000).");
        return;
      }
      setFormError("");
      placeOrder(customerName.trim(), customerPhone.trim());
      setCustomerName("");
      setCustomerPhone("");
    };

    return (
      <section className="all-section">
        <div className="all-wrap" style={{ maxWidth: 1024 }}>
          <h2 className="all-page-title" style={{ marginBottom: 20 }}>Dambiisha Adeegga (Your Cart)</h2>

          {cart.length === 0 ? (
            <div className="all-empty-box">
              <p>Dambiishaadu way madhan tahay hadda.</p>
              <a
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("products");
                }}
                className="all-btn-primary"
              >
                Soo Iibso Alaab
              </a>
            </div>
          ) : (
            <div className="all-cart-layout">
              <div className="all-cart-list">
                {cart.map((item) => {
                  const storeProduct = products.find((p) => p.id === item.id);
                  const maxStock = storeProduct ? storeProduct.stock : item.qty;
                  return (
                    <div key={item.id} className="all-cart-row">
                      <div className="all-cart-prod">
                        <img src={item.image} alt={item.name} />
                        <div>
                          <div style={{ fontWeight: 700, color: "#1e293b" }}>{item.name}</div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: "#ea580c" }}>${item.price} / xabbo</div>
                          <div style={{ fontSize: 12, color: "#94a3b8" }}>Bakhaarka waxaa yaalla: {maxStock}</div>
                        </div>
                      </div>

                      <div className="all-qty-box">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, item.qty - 1)}
                          className="all-qty-btn"
                        >
                          -
                        </button>
                        <span className="all-qty-val">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, item.qty + 1)}
                          disabled={item.qty >= maxStock}
                          className="all-qty-btn"
                        >
                          +
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="all-remove-btn"
                        >
                          Ka saar
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <form onSubmit={handleCheckout} className="all-checkout-form">
                <h3>Xaqiiji Dalabka (Checkout)</h3>
                <div className="all-total-line">
                  <span>Wadarta Lacagta:</span>
                  <span className="all-total-val">${totalAmount}</span>
                </div>

                <div className="all-input-group">
                  <label>Magacaaga oo buuxa</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Tusaale: Abdiweli Mohamud"
                  />
                </div>

                <div className="all-input-group">
                  <label>Telefoonka (61XXXXXXX)</label>
                  <input
                    type="text"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="615000000"
                    maxLength={9}
                  />
                </div>

                {formError && <p className="all-err">{formError}</p>}

                <button type="submit" className="all-btn-primary" style={{ width: "100%" }}>
                  Confirm Order (Dalbo Hadda)
                </button>
              </form>
            </div>
          )}
        </div>
      </section>
    );
  }

  if (currentPage === "orders") {
    return (
      <section className="all-section">
        <div className="all-wrap" style={{ maxWidth: 1024 }}>
          <div className="all-page-head">
            <h2 className="all-page-title">Dalabaadka La Sameeyay (Orders)</h2>
            <a
              href="#store"
              onClick={(e) => {
                e.preventDefault();
                navigate("store");
              }}
              style={{ fontSize: 14, fontWeight: 600, color: "#ea580c" }}
            >
              Eeg Bakhaarka (Store) →
            </a>
          </div>

          {orders.length === 0 ? (
            <div className="all-empty-box">
              <p>Weli wax dalab ah lama samayn.</p>
              <a
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("products");
                }}
                className="all-btn-primary"
              >
                Bilow Adeegga
              </a>
            </div>
          ) : (
            <div className="all-orders-list">
              {orders.map((order) => (
                <div key={order.id} className="all-order-card">
                  <div className="all-order-top">
                    <div>
                      <span className="all-order-id">Order #{order.id}</span>
                      <strong style={{ marginLeft: 10, color: "#1e293b" }}>{order.customerName}</strong>
                      <span style={{ marginLeft: 8, fontSize: 12, color: "#64748b" }}>({order.customerPhone})</span>
                    </div>
                    <div>
                      <span style={{ fontSize: 12, color: "#94a3b8", marginRight: 12 }}>{order.date}</span>
                      <strong style={{ color: "#0f172a" }}>Total: ${order.total}</strong>
                    </div>
                  </div>

                  <div className="all-order-items">
                    {order.items.map((item) => (
                      <div key={item.id} className="all-order-item">
                        <span>
                          {item.name} × <strong>{item.qty}</strong>
                        </span>
                        <span>${item.price * item.qty}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="all-section">
      <div className="all-wrap">
        <div className="all-toolbar">
          <div className="all-tabs">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`all-tab ${selectedCategory === cat ? "active" : ""}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <p className="all-count">
            Waxaa muuqda <strong>{filteredProducts.length}</strong> alaab
          </p>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="all-empty-box">
            <p style={{ marginBottom: 0 }}>Ma jirto alaab u dhiganta raadintaada.</p>
          </div>
        ) : (
          <div className="all-grid">
            {filteredProducts.map((product) => {
              const isOutOfStock = product.stock === 0;
              return (
                <div key={product.id} className="all-card">
                  <div className="all-img-box">
                    <img
                      src={product.image}
                      alt={product.name}
                      className={isOutOfStock ? "soldout" : ""}
                    />
                    <span className="all-badge-cat">{product.category}</span>
                    <span className={`all-badge-stock ${isOutOfStock ? "empty" : ""}`}>
                      {isOutOfStock ? "Sold Out" : `Stock: ${product.stock}`}
                    </span>
                  </div>

                  <div className="all-card-content">
                    <div>
                      <h3 className="all-card-title">{product.name}</h3>
                      <div className="all-card-meta">
                        <span className="all-card-price">${product.price}</span>
                        <span className="all-card-sold">Sold: {product.sold}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      disabled={isOutOfStock}
                      className="all-add-btn"
                    >
                      {isOutOfStock ? "Out of Stock" : "+ Add to Cart"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
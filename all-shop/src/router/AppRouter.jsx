import React, { useState, useEffect } from "react";
import { INITIAL_PRODUCTS } from "../assets/productsData";
import MainLayout from "../layout/MainLayout";

export default function AppRouter() {
  const [currentPage, setCurrentPage] = useState("home");
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace("#", "") || "home";
      setCurrentPage(hash);
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const navigate = (page) => {
    window.location.hash = page;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2200);
  };

  const addToCart = (product) => {
    if (product.stock <= 0) return;
    setCart((prev) => {
      const found = prev.find((item) => item.id === product.id);
      if (found) {
        if (found.qty >= product.stock) {
          notify(`Bakhaarka waxaa yaalla ugu badnaan ${product.stock} xabbo.`);
          return prev;
        }
        return prev.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { ...product, qty: 1 }];
    });
    notify(`Waxaa lagu daray dambiisha: ${product.name}`);
  };

  const updateCartQty = (id, qty) => {
    const storeItem = products.find((p) => p.id === id);
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    if (storeItem && qty > storeItem.stock) return;
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, qty } : item)));
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const placeOrder = (customerName, customerPhone) => {
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    setProducts((prev) =>
      prev.map((prod) => {
        const bought = cart.find((c) => c.id === prod.id);
        if (!bought) return prod;
        return {
          ...prod,
          stock: prod.stock - bought.qty,
          sold: prod.sold + bought.qty,
        };
      })
    );

    setOrders((prev) => [
      {
        id: Math.floor(1000 + Math.random() * 9000),
        customerName,
        customerPhone,
        items: cart,
        total,
        date: new Date().toLocaleDateString(),
      },
      ...prev,
    ]);

    setCart([]);
    notify("Dalabkii waa la xaqiijiyay! Bakhaarka waa la cusboonaysiiyay.");
    navigate("orders");
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <MainLayout
      currentPage={currentPage}
      navigate={navigate}
      products={products}
      selectedCategory={selectedCategory}
      setSelectedCategory={setSelectedCategory}
      search={search}
      setSearch={setSearch}
      cart={cart}
      addToCart={addToCart}
      updateCartQty={updateCartQty}
      removeFromCart={removeFromCart}
      placeOrder={placeOrder}
      orders={orders}
      cartCount={cartCount}
      toast={toast}
    />
  );
}
import { useEffect, useMemo, useState } from "react";
import { products } from "./products";
import { config } from "./config";

type Cart = Record<number, number>;

const money = (n: number) => "$" + n.toFixed(2);

function loadCart(): Cart {
  try {
    return JSON.parse(localStorage.getItem("cart") || "{}");
  } catch {
    return {};
  }
}

export default function App() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<Cart>(loadCart);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const categories = useMemo(() => ["All", ...new Set(products.map((p) => p.cat))], []);

  const visible = products.filter(
    (p) =>
      (category === "All" || p.cat === category) &&
      p.name.toLowerCase().includes(query.toLowerCase())
  );

  const change = (id: number, delta: number) =>
    setCart((c) => {
      const next = { ...c, [id]: (c[id] || 0) + delta };
      if (next[id] <= 0) delete next[id];
      return next;
    });

  const cartItems = products.filter((p) => cart[p.id]);
  const count = cartItems.reduce((s, p) => s + cart[p.id], 0);
  const total = cartItems.reduce((s, p) => s + cart[p.id] * p.price, 0);

  const checkout = () => {
    if (!count) return alert("Your cart is empty.");
    alert("Thanks for your order! (demo)");
    setCart({});
    setOpen(false);
  };

  return (
    <>
      <header>
        <h1>🛍️ {config.appName} Marketplace{config.env !== "production" && ` (${config.env.toUpperCase()})`}</h1>
        <input
          placeholder="Search products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="cart-btn" onClick={() => setOpen(true)}>
          Cart ({count})
        </button>
      </header>

      <div className="filters">
        {categories.map((c) => (
          <button key={c} className={c === category ? "active" : ""} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>

      <main>
        {visible.length === 0 && <div className="empty">No products found.</div>}
        {visible.map((p) => (
          <div className="card" key={p.id}>
            <div className="img">{p.icon}</div>
            <div className="body">
              <span className="cat">{p.cat}</span>
              <strong>{p.name}</strong>
              <span className="price">{money(p.price)}</span>
              <button
                onClick={() => {
                  change(p.id, 1);
                  setOpen(true);
                }}
              >
                Add to cart
              </button>
            </div>
          </div>
        ))}
      </main>

      <aside className={open ? "open" : ""}>
        <h2>
          Your Cart <button onClick={() => setOpen(false)}>×</button>
        </h2>
        <div id="items">
          {cartItems.length === 0 && <p>Your cart is empty.</p>}
          {cartItems.map((p) => (
            <div className="row" key={p.id}>
              <span>{p.icon}</span>
              <span>{p.name}</span>
              <button onClick={() => change(p.id, -1)}>−</button>
              <span>{cart[p.id]}</span>
              <button onClick={() => change(p.id, 1)}>+</button>
            </div>
          ))}
        </div>
        <div className="total">
          <span>Total</span>
          <span>{money(total)}</span>
        </div>
        <button className="checkout" onClick={checkout}>
          Checkout
        </button>
      </aside>
    </>
  );
}

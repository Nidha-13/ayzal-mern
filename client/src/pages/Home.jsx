import { API_URL } from "../config";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";
import { ShoppingCart } from "lucide-react";


const CATEGORIES = ["All", "Salwar suits", "Cotton kurta sets", "co-ord sets","party wears","western","bestsellers & new arrivals"];

function Home() {
  const { user, logout } = useAuth();
  const { addToCart, count } = useCart();
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");

  useEffect(() => {
    fetch(`${API_URL}/api/products`)
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Could not load products:", err));
  }, []);

  const visible =
    category === "All" ? products : products.filter((p) => p.category === category);

  return (
    <>
      <section className="hero">
        <div className="top-right">
          <Link to="/cart" className="cart-icon" aria-label="Cart">
  <ShoppingCart size={22} />
  {count > 0 && <span className="cart-badge">{count}</span>}
</Link> 
  {user ? (
    <>
      <span>Hi, {user.name}</span>
      <Link to="/my-orders">My Orders</Link>
      {user.role === "admin" && <Link to="/admin">Admin</Link>}
      <a href="#" onClick={(e) => { e.preventDefault(); logout(); }}>Logout</a>
    </>
  ) : (
    <>
      <Link to="/login">Login</Link>
      <Link to="/register">Register</Link>
    </>
  )}
</div>
        <img src="/images/logo.jpeg" alt="Ayzal Boutique logo" className="hero-logo" />
        <h1 className="brand-name">Ayzal Boutique</h1>
        <p className="tagline">Pakistani Suits, Salwars &amp; Short Tops</p>
        <a href="#collection" className="hero-btn">View Collection</a>
      </section>

      <section className="collection" id="collection">
        <h2>Our Collection</h2>
        <div className="filters">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className={category === c ? "active" : ""}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid">
          {visible.map((p) => (
  <div className="card" key={p._id}>
    <img className="card-img" src={p.image} alt={p.name} />
    <h3>{p.name}</h3>
    <p className="price">₹{p.price}</p>
    <button className="order-btn" onClick={() => addToCart(p)}>
      Add to Cart
    </button>
  </div>
))}
</div>
      </section>

      <footer>
        <nav className="footer-nav" style={{ display: 'flex', gap: '24px' }}>
          <a href="#">Home</a>
          <a href="#collection">Collection</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>
        <p>© 2026 Ayzal Boutique</p>
      </footer>
    </>
  );
}

export default Home;
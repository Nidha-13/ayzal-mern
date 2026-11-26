import { useState, useEffect } from "react";

const WHATSAPP_NUMBER = "91XXXXXXXXXX"; // boutique's number with country code, no + or spaces
const CATEGORIES = ["All", "Short Tops", "Churidars", "Salwars"];

function App() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Could not load products:", err));
  }, []);

  const visible =
    category === "All" ? products : products.filter((p) => p.category === category);

  return (
    <>
      <section className="hero">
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
          {visible.map((p) => {
            const msg = encodeURIComponent(
              `Hi Ayzal Boutique, I'm interested in: ${p.name} (₹${p.price})`
            );
            return (
              <div className="card" key={p._id}>
                <img className="card-img" src={p.image} alt={p.name} />
                <h3>{p.name}</h3>
                <p className="price">₹{p.price}</p>
                <a
                  className="order-btn"
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Order on WhatsApp
                </a>
              </div>
            );
          })}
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

export default App;
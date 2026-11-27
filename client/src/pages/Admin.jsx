import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { API_URL } from "../config";

const API = `${API_URL}/api`;
const CATEGORIES = ['Salwar suits', 'Cotton kurta sets', 'co-ord sets','party wears','western','bestsellers & new arrivals']; // <-- use YOUR names, same as Product.js
const STATUSES = ["Placed", "Confirmed", "Shipped", "Delivered", "Cancelled"];

function authHeaders() {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  };
}

export default function Admin() {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    category: CATEGORIES[0],
    price: "",
    image: "",
  });

  async function loadAll() {
    try {
      const [pRes, oRes] = await Promise.all([
        fetch(`${API}/products`),
        fetch(`${API}/orders`, { headers: authHeaders() }),
      ]);
      setProducts(await pRes.json());
      const oData = await oRes.json();
      if (!oRes.ok) throw new Error(oData.message || "Could not load orders");
      setOrders(oData);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    if (user && user.role === "admin") loadAll();
  }, [user]);

  if (!user || user.role !== "admin") {
    return (
      <div className="cart-page">
        <h2>Admins only</h2>
        <p><Link to="/">← Back to shop</Link></p>
      </div>
    );
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function uploadImage(e) {
    const file = e.target.files[0];
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const data = new FormData();
      data.append("image", file);
      const res = await fetch(`${API}/upload`, {
        method: "POST",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        body: data,
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Upload failed");
      setForm((f) => ({ ...f, image: json.url }));
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  async function addProduct(e) {
    e.preventDefault();
    setError("");
    const res = await fetch(`${API}/products`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({ ...form, price: Number(form.price) }),
    });
    const data = await res.json();
    if (!res.ok) return setError(data.message || "Could not add product");
    setForm({ name: "", category: CATEGORIES[0], price: "", image: "" });
    loadAll();
  }

  async function deleteProduct(id) {
    if (!window.confirm("Delete this product?")) return;
    const res = await fetch(`${API}/products/${id}`, {
      method: "DELETE",
      headers: authHeaders(),
    });
    if (!res.ok) return setError("Could not delete product");
    loadAll();
  }

  async function changeStatus(id, status) {
    const res = await fetch(`${API}/orders/${id}/status`, {
      method: "PUT",
      headers: authHeaders(),
      body: JSON.stringify({ status }),
    });
    if (!res.ok) return setError("Could not update status");
    loadAll();
  }

  return (
    <div className="cart-page">
      <h2>Admin Panel</h2>
      {error && <p className="auth-error">{error}</p>}

      <h3>Add a product</h3>
      <form className="checkout-form" onSubmit={addProduct}>
        <input name="name" placeholder="Product name" value={form.name} onChange={handleChange} required />
        <select name="category" value={form.category} onChange={handleChange}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <input name="price" type="number" min="1" placeholder="Price (₹)" value={form.price} onChange={handleChange} required />

        <label>Product photo</label>
        <input type="file" accept="image/*" onChange={uploadImage} />
        {uploading && <p>Uploading photo...</p>}
        {form.image && (
          <img src={form.image} alt="preview" style={{ width: 90, borderRadius: 10, marginBottom: 12 }} />
        )}

        <button type="submit" className="place-btn" disabled={uploading}>Add product</button>
      </form>

      <h3>Products ({products.length})</h3>
      {products.map((p) => (
        <div className="cart-row" key={p._id}>
          <div className="cart-info">
            <h3>{p.name}</h3>
            <p>{p.category} · ₹{p.price}</p>
          </div>
          <button className="remove" onClick={() => deleteProduct(p._id)}>Delete</button>
        </div>
      ))}

      <h3>Orders ({orders.length})</h3>
      {orders.map((o) => (
        <div className="cart-row order-card" key={o._id}>
          <div className="cart-info">
            <h3>#{o._id.slice(-6).toUpperCase()} · ₹{o.total}</h3>
            <p>{o.user ? `${o.user.name} (${o.user.email})` : "Deleted user"}</p>
            <p>{o.delivery.fullName}, {o.delivery.phone}</p>
            <p>{o.delivery.address}, {o.delivery.city}, {o.delivery.state} {o.delivery.pincode}</p>
            {o.items.map((i, idx) => (
              <p key={idx}>{i.name} × {i.qty}</p>
            ))}
          </div>
          <select value={o.status} onChange={(e) => changeStatus(o._id, e.target.value)}>
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      ))}

      <p><Link to="/">← Back to shop</Link></p>
    </div>
  );
}
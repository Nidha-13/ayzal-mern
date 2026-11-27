import { API_URL } from "../config";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { user } = useAuth();
  const { items, total, clearCart } = useCart();
  const [form, setForm] = useState({
    fullName: user ? user.name : "",
    phone: "",
    address: "",
    city: "",
    state: "Kerala",
    pincode: "",
  });
  const [error, setError] = useState("");
  const [orderId, setOrderId] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          items: items.map((i) => ({ product: i._id, qty: i.qty })),
          delivery: form,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Could not place order");
      clearCart();
      setOrderId(data._id);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (orderId) {
    return (
      <div className="cart-page">
        <h2>Thank you! 🎉</h2>
        <p>Your order has been placed. Payment is Cash on Delivery.</p>
        <p>Order number: <strong>{orderId}</strong></p>
        <p><Link to="/">← Back to shop</Link></p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="cart-page">
        <h2>Please log in to checkout</h2>
        <p><Link to="/login">Login</Link> or <Link to="/register">Register</Link></p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <h2>Your cart is empty</h2>
        <p><Link to="/">← Back to shop</Link></p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>Delivery details</h2>

      <form className="checkout-form" onSubmit={handleSubmit}>
        {error && <p className="auth-error">{error}</p>}
        <input name="fullName" placeholder="Full name" value={form.fullName} onChange={handleChange} required />
        <input name="phone" placeholder="Phone (10 digits)" value={form.phone} onChange={handleChange} required />
        <textarea name="address" placeholder="House name / street / landmark" value={form.address} onChange={handleChange} required />
        <input name="city" placeholder="City / town" value={form.city} onChange={handleChange} required />
        <input name="state" placeholder="State" value={form.state} onChange={handleChange} required />
        <input name="pincode" placeholder="Pincode (6 digits)" value={form.pincode} onChange={handleChange} required />

        <h3>Order summary</h3>
        {items.map((i) => (
          <p key={i._id}>{i.name} × {i.qty} — ₹{i.price * i.qty}</p>
        ))}
        <h3>Total: ₹{total}</h3>
        <p>Payment method: Cash on Delivery</p>

        <button type="submit" className="place-btn" disabled={loading}>
          {loading ? "Placing order..." : "Place Order"}
        </button>
      </form>

      <p><Link to="/cart">← Back to cart</Link></p>
    </div>
  );
}
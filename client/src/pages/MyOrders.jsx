import { API_URL } from "../config";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function MyOrders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;
    fetch(`${API_URL}/api/orders/mine`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (!Array.isArray(data)) throw new Error(data.message || "Could not load orders");
        setOrders(data);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) {
    return (
      <div className="cart-page">
        <h2>Please log in to see your orders</h2>
        <p><Link to="/login">Login</Link></p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>My Orders</h2>
      {loading && <p>Loading...</p>}
      {error && <p className="auth-error">{error}</p>}
      {!loading && !error && orders.length === 0 && <p>You haven't placed any orders yet.</p>}

      {orders.map((o) => (
        <div className="cart-row order-card" key={o._id}>
          <div className="cart-info">
            <h3>Order #{o._id.slice(-6).toUpperCase()}</h3>
            <p>{new Date(o.createdAt).toLocaleDateString("en-IN")} · {o.status}</p>
            {o.items.map((i, idx) => (
              <p key={idx}>{i.name} × {i.qty}</p>
            ))}
            <p><strong>Total: ₹{o.total}</strong> (Cash on Delivery)</p>
          </div>
        </div>
      ))}

      <p><Link to="/">← Back to shop</Link></p>
    </div>
  );
}
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, changeQty, removeItem, total } = useCart();

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {items.map((i) => (
            <div className="cart-row" key={i._id}>
              <img src={i.image} alt={i.name} />
              <div className="cart-info">
                <h3>{i.name}</h3>
                <p>₹{i.price}</p>
              </div>
              <div className="qty">
                <button onClick={() => changeQty(i._id, -1)}>−</button>
                <span>{i.qty}</span>
                <button onClick={() => changeQty(i._id, 1)}>+</button>
              </div>
              <button className="remove" onClick={() => removeItem(i._id)}>
                Remove
              </button>
            </div>
          ))}
          <h3 className="cart-total">Total: ₹{total}</h3>
          <Link to="/checkout" className="place-btn">Proceed to Checkout</Link>
        </>
      )}

      <p><Link to="/">← Continue shopping</Link></p>
    </div>
  );
}
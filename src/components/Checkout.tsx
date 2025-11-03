import type { Product } from "../types";
import { useNavigate } from "react-router-dom";

type CartItem = Product & { cartQuantity: number };

type Props = {
  cart: CartItem[];
  clearCart: () => void;
};

export default function Checkout({ cart, clearCart }: Props) {
  const navigate = useNavigate();
  const total = cart.reduce(
    (sum, i) => sum + i.price * i.cartQuantity,
    0
  );

  const handleConfirm = () => {
    alert("✅ Checkout successful! Thank you for your purchase.");
    clearCart();
    navigate("/");
  };

  return (
    <div className="card shadow-sm p-4">
      <h2 className="mb-3">Checkout Summary</h2>
      <ul className="list-group mb-3">
        {cart.map((item) => (
          <li
            key={item.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <div>
              <strong>{item.name}</strong> x {item.cartQuantity}
            </div>
            <span>₱{item.price * item.cartQuantity}</span>
          </li>
        ))}
      </ul>
      <h4 className="text-end mb-3">Total: ₱{total.toLocaleString()}</h4>
      <div className="text-end">
        <button className="btn btn-primary me-2" onClick={() => navigate("/cart")}>
          Back to Cart
        </button>
        <button className="btn btn-success" onClick={handleConfirm}>
          Confirm Purchase
        </button>
      </div>
    </div>
  );
}

import type { Product } from "../types";

type CartItem = Product & { cartQuantity: number };

type Props = {
  cart: CartItem[];
  increaseQty: (id: number) => void;
  decreaseQty: (id: number) => void;
  removeFromCart: (id: number) => void;
  checkout: () => void;
};

export default function Cart({
  cart,
  increaseQty,
  decreaseQty,
  removeFromCart,
  checkout,
}: Props) {
  const total = cart.reduce(
    (sum, i) => sum + i.price * i.cartQuantity,
    0
  );

  if (cart.length === 0)
    return <p className="text-center">Your cart is empty 🛒</p>;

  return (
    <div>
      <h2 className="text-center mb-4">Your Cart</h2>
      <div className="table-responsive">
        <table className="table table-bordered text-center align-middle">
          <thead className="table-primary">
            <tr>
              <th>Image</th>
              <th>Product</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Subtotal</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((i) => (
              <tr key={i.id}>
                <td>
                  <img src={i.image} width="60" className="rounded" />
                </td>
                <td>{i.name}</td>
                <td>₱{i.price}</td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-secondary me-1"
                    onClick={() => decreaseQty(i.id)}
                  >
                    −
                  </button>
                  {i.cartQuantity}
                  <button
                    className="btn btn-sm btn-outline-secondary ms-1"
                    onClick={() => increaseQty(i.id)}
                  >
                    +
                  </button>
                </td>
                <td>₱{i.price * i.cartQuantity}</td>
                <td>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => removeFromCart(i.id)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="alert alert-info text-end">
        <strong>Total:</strong> ₱{total.toLocaleString()}
      </div>
      <div className="text-end">
        <button className="btn btn-success px-4" onClick={checkout}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

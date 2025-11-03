import { useState } from "react";
import { Link } from "react-router-dom";
import type { Product } from "../types";

type Props = {
  products: Product[];
  addToCart: (product: Product) => void;
};

export default function ProductList({ products, addToCart }: Props) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = Array.from(new Set(products.map((p) => p.category)));

  const filtered =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div>
      <h2 className="text-center mb-3">Product List</h2>

      <div className="mb-3 text-center">
        <label className="me-2 fw-bold">Filter by Category:</label>
        <select
          className="form-select d-inline w-auto"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option>All</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="row g-4">
        {filtered.map((p) => (
          <div key={p.id} className="col-md-4">
            <div
              className={`card h-100 shadow-sm ${
                p.quantity < 5 ? "border-danger" : ""
              }`}
            >
              <img
                src={p.image}
                alt={p.name}
                className="card-img-top"
                style={{ height: "180px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">{p.name}</h5>
                <p className="card-text">
                  <strong>₱{p.price}</strong> <br />
                  Stock Left: {p.quantity} <br />
                  Subtotal: ₱{p.price * p.quantity}
                </p>

                {p.quantity <= 0 ? (
                  <button className="btn btn-secondary w-100 mt-2" disabled>
                    Out of Stock
                  </button>
                ) : (
                  <button
                    className="btn btn-success w-100 mt-2"
                    onClick={() => addToCart(p)}
                  >
                    Add to Cart 🛒
                  </button>
                )}
              </div>
              <div className="card-footer bg-transparent border-0">
                <Link to={`/product/${p.id}`} className="btn btn-primary w-100">
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

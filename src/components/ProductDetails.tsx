import { useParams, Link } from "react-router-dom";
import type { Product } from "../types";

type Props = {
  products: Product[];
};

export default function ProductDetails({ products }: Props) {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === Number(id));

  if (!product) return <p>Product not found</p>;

  return (
    <div className="card shadow-sm p-4">
      <div className="row g-3">
        <div className="col-md-4">
          <img
            src={product.image}
            alt={product.name}
            className="img-fluid rounded"
          />
        </div>
        <div className="col-md-8">
          <h2>{product.name}</h2>
          <p><strong>Category:</strong> {product.category}</p>
          <p>{product.description}</p>
          <p><strong>Specs:</strong> {product.specs}</p>
          <p><strong>Rating:</strong> ⭐ {product.rating}</p>
          <p><strong>Price:</strong> ₱{product.price}</p>
          <p><strong>Quantity:</strong> {product.quantity}</p>
          <p><strong>Subtotal:</strong> ₱{product.price * product.quantity}</p>
          <Link to="/" className="btn btn-secondary mt-2">Back to List</Link>
        </div>
      </div>
    </div>
  );
}

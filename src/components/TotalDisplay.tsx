import type { Product } from "../types";

type Props = {
  products: Product[];
};

export default function TotalDisplay({ products }: Props) {
  const total = products.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );

  return (
    <div className="alert alert-info mt-4 text-end">
      <h5>Total Value of All Products: ₱{total.toLocaleString()}</h5>
    </div>
  );
}

import { useState, type ChangeEvent, type FormEvent } from "react";
import type { Product } from "../types";

type Props = {
  addProduct: (product: Product) => void;
};

export default function ProductForm({ addProduct }: Props) {
  const [form, setForm] = useState<Product>({
    id: 0,
    image: "",
    name: "",
    category: "",
    description: "",
    specs: "",
    rating: 0,
    price: 0,
    quantity: 0,
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: name === "price" || name === "quantity" || name === "rating" ? +value : value,
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.category || !form.price) {
      alert("Please fill out all fields!");
      return;
    }
    addProduct(form);
    alert("Product Added Successfully!");
    setForm({
      id: 0,
      image: "",
      name: "",
      category: "",
      description: "",
      specs: "",
      rating: 0,
      price: 0,
      quantity: 0,
    });
  };

  return (
    <div className="card p-4 shadow-sm">
      <h3 className="mb-3 text-center">Add New Product</h3>
      <form onSubmit={handleSubmit} className="row g-3">
        {[
          { label: "Image URL", name: "image" },
          { label: "Product Name", name: "name" },
          { label: "Category", name: "category" },
          { label: "Specification", name: "specs" },
        ].map((field) => (
          <div className="col-md-6" key={field.name}>
            <label className="form-label">{field.label}</label>
            <input
              name={field.name}
              className="form-control"
              value={(form as any)[field.name]}
              onChange={handleChange}
            />
          </div>
        ))}

        <div className="col-12">
          <label className="form-label">Description</label>
          <textarea
            name="description"
            className="form-control"
            value={form.description}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-4">
          <label className="form-label">Rating</label>
          <input
            name="rating"
            type="number"
            className="form-control"
            value={form.rating}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">Price</label>
          <input
            name="price"
            type="number"
            className="form-control"
            value={form.price}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">Quantity</label>
          <input
            name="quantity"
            type="number"
            className="form-control"
            value={form.quantity}
            onChange={handleChange}
          />
        </div>

        <div className="col-12 text-center">
          <button type="submit" className="btn btn-success px-5">
            Add Product
          </button>
        </div>
      </form>
    </div>
  );
}

import { useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import defaultProducts from "./data";
import type { Product } from "./types";

type CartItem = Product & { cartQuantity: number };

export default function App() {
  const [products, setProducts] = useState<Product[]>(defaultProducts);
  const [cart, setCart] = useState<CartItem[]>([]);
  const navigate = useNavigate();

  // ✅ Add Product
  const addProduct = (newProduct: Product) => {
    setProducts([...products, { ...newProduct, id: products.length + 1 }]);
  };

  // // ✅ Update Product (used by Edit Product)
  // const updateProduct = (updatedProduct: Product) => {
  //   setProducts(
  //     products.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
  //   );
  // };

  // ✅ Add to Cart (with stock control)
  const addToCart = (product: Product) => {
    if (product.quantity <= 0) {
      alert("❌ Out of stock!");
      return;
    }

    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, cartQuantity: item.cartQuantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, cartQuantity: 1 }]);
    }

    setProducts(
      products.map((p) =>
        p.id === product.id ? { ...p, quantity: p.quantity - 1 } : p
      )
    );
  };

  // ✅ Increase quantity in cart
  const increaseQty = (id: number) => {
    const product = products.find((p) => p.id === id);
    if (!product || product.quantity <= 0) {
      alert("⚠️ No more stock available!");
      return;
    }

    setCart(
      cart.map((i) =>
        i.id === id ? { ...i, cartQuantity: i.cartQuantity + 1 } : i
      )
    );
    setProducts(
      products.map((p) =>
        p.id === id ? { ...p, quantity: p.quantity - 1 } : p
      )
    );
  };

  // ✅ Decrease quantity
  const decreaseQty = (id: number) => {
    const item = cart.find((i) => i.id === id);
    if (!item) return;

    if (item.cartQuantity <= 1) {
      setCart(cart.filter((i) => i.id !== id));
    } else {
      setCart(
        cart.map((i) =>
          i.id === id ? { ...i, cartQuantity: i.cartQuantity - 1 } : i
        )
      );
    }

    setProducts(
      products.map((p) =>
        p.id === id ? { ...p, quantity: p.quantity + 1 } : p
      )
    );
  };

  // ✅ Remove item
  const removeFromCart = (id: number) => {
    const item = cart.find((i) => i.id === id);
    if (!item) return;

    setCart(cart.filter((i) => i.id !== id));
    setProducts(
      products.map((p) =>
        p.id === id ? { ...p, quantity: p.quantity + item.cartQuantity } : p
      )
    );
  };

  // ✅ Checkout
  const checkout = () => navigate("/checkout");
  const clearCart = () => setCart([]);

  return (
    <div className="container py-4">
      {/* ✅ Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4 rounded">
        <div className="container-fluid">
          <Link to="/" className="navbar-brand">
            Product Management App
          </Link>
          <div className="navbar-nav">
            <Link to="/" className="nav-link">
              Products
            </Link>
            <Link to="/add" className="nav-link">
              Add Product
            </Link>
            {/* <Link to="/edit" className="nav-link">
              Edit Product
            </Link> */}
            <Link to="/cart" className="nav-link">
              Cart ({cart.reduce((sum, i) => sum + i.cartQuantity, 0)})
            </Link>
          </div>
        </div>
      </nav>

      {/* ✅ Routes */}
      <Routes>
        <Route
          path="/"
          element={<ProductList products={products} addToCart={addToCart} />}
        />
        <Route path="/add" element={<ProductForm addProduct={addProduct} />} />
        {/* <Route
          path="/edit"
          element={<EditProduct products={products} updateProduct={updateProduct} />}
        /> */}
        <Route
          path="/product/:id"
          element={<ProductDetails products={products} />}
        />
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
              removeFromCart={removeFromCart}
              checkout={checkout}
            />
          }
        />
        <Route
          path="/checkout"
          element={<Checkout cart={cart} clearCart={clearCart} />}
        />
      </Routes>
    </div>
  );
}

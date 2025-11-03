import type { Product } from "./types";

const defaultProducts: Product[] = [
  {
    id: 1,
    image: "/images/headphone.jpg",
    name: "Headphones",
    category: "Electronics",
    description: "High-quality over-ear headphones.",
    specs: "Bluetooth, Noise-Cancelling",
    rating: 4.5,
    price: 1200,
    quantity: 90,
  },
  {
    id: 2,
    image: "/images/keyboard.jpg",
    name: "Keyboard",
    category: "Electronics",
    description: "Mechanical keyboard with RGB lights.",
    specs: "Blue Switch, USB Type-C",
    rating: 4.7,
    price: 1500,
    quantity: 150,
  },
  {
    id: 3,
    image: "/images/bottle.jpg",
    name: "Water Bottle",
    category: "Home",
    description: "Eco-friendly insulated bottle.",
    specs: "500 ml, Stainless Steel",
    rating: 4.2,
    price: 500,
    quantity: 250,
  },
];

export default defaultProducts;

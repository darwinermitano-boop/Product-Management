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
    price: 20,
    quantity: 1000,
  },
  {
    id: 4,
    name: "Smart Watch",
    category: "Wearables",
    description:
      "Track your fitness, heart rate, and sleep with a stylish, lightweight smartwatch.",
    specs: "Heart Rate, Step Counter, Sleep Tracker, Waterproof",
    rating: 4.6,
    price: 1899,
    quantity: 250,
    image: "/images/smartwatch.jpg",
  },
  {
    id: 5,
    name: "Minimalist Wall Clock",
    category: "Home Essentials",
    description:
      "A simple, silent wall clock with a modern design that complements any room.",
    specs: "12-inch Diameter, Silent Sweep, Matte Finish",
    rating: 4.5,
    price: 999,
    quantity: 50,
    image: "/images/wallclock.jpg",
  },
  {
    id: 6,
    name: "Ergonomic Mouse Pad",
    category: "Computer Accessories",
    description:
      "Soft wrist support mouse pad designed to reduce strain during long work hours.",
    specs: "Non-slip Base, Memory Foam Wrist Rest, Smooth Surface",
    rating: 4.5,
    price: 399,
    quantity: 30,
    image: "/images/mousepad.jpg",
  },
];

export default defaultProducts;

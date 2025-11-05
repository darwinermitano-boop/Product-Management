export interface Product {
  id: number;             // product id
  name: string;           // product name
  category: string;       // like electronics
  description: string;    // short product information
  specs: string;          // product specifications
  rating: number;         // rating value like 4.5
  price: number;          // price per item
  quantity: number;       // available stock
  image: string;          // image path like this (/images/mouse.jpg)
}

export interface CartItem extends Product {
  cartQuantity: number;   
}

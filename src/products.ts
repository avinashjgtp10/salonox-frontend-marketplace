export interface Product {
  id: number;
  name: string;
  price: number;
  cat: string;
  icon: string;
}

export const products: Product[] = [
  { id: 1, name: "Wireless Headphones", price: 59.99, cat: "Electronics", icon: "🎧" },
  { id: 2, name: "Smart Watch", price: 129.0, cat: "Electronics", icon: "⌚" },
  { id: 3, name: "Running Shoes", price: 74.5, cat: "Fashion", icon: "👟" },
  { id: 4, name: "Denim Jacket", price: 49.9, cat: "Fashion", icon: "🧥" },
  { id: 5, name: "Coffee Maker", price: 89.0, cat: "Home", icon: "☕" },
  { id: 6, name: "Desk Lamp", price: 24.99, cat: "Home", icon: "💡" },
  { id: 7, name: "Backpack", price: 39.0, cat: "Fashion", icon: "🎒" },
  { id: 8, name: "Bluetooth Speaker", price: 34.99, cat: "Electronics", icon: "🔊" },
  { id: 9, name: "Plant Pot", price: 14.5, cat: "Home", icon: "🪴" },
  { id: 10, name: "Sunglasses", price: 19.99, cat: "Fashion", icon: "🕶️" },
];

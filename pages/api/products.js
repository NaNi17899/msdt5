// pages/api/products.js
let products = [
  { id: 1, name: "Eco Bike", price: 199.99, stock: 12 },
  { id: 2, name: "Canvas Backpack", price: 49.99, stock: 30 },
  { id: 3, name: "Water Bottle", price: 9.99, stock: 100 }
];

export default function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json({ products });
  }

  res.setHeader("Allow", ["GET"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}

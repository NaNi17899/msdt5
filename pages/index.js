// pages/index.js
import { useEffect, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products || []));
  }, []);

  return (
    <main style={{ fontFamily: "Arial", padding: 20 }}>
      <h1>🛒 Simple E-Commerce API Demo</h1>
      <h2>Available Products</h2>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            <strong>{p.name}</strong> — ${p.price} — stock: {p.stock}
          </li>
        ))}
      </ul>
      <p>Try API routes:</p>
      <ul>
        <li>/api/products</li>
        <li>/api/orders</li>
      </ul>
    </main>
  );
}

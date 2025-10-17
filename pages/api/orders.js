// pages/api/orders.js
import { v4 as uuidv4 } from "uuid";

global.orders = global.orders || []; // keep in-memory data

export default function handler(req, res) {
  const orders = global.orders;

  if (req.method === "GET") {
    return res.status(200).json({ orders });
  }

  if (req.method === "POST") {
    const { customerName, items, address } = req.body || {};

    if (!customerName || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "Invalid order data" });
    }

    const newOrder = {
      id: uuidv4(),
      customerName,
      items,
      address,
      status: "created",
      createdAt: new Date().toISOString(),
    };

    orders.push(newOrder);
    return res.status(201).json({ order: newOrder });
  }

  res.setHeader("Allow", ["GET", "POST"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}

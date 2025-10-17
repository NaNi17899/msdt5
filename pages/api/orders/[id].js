// pages/api/orders/[id].js
export default function handler(req, res) {
  const { id } = req.query;
  const orders = global.orders || [];

  const orderIndex = orders.findIndex((o) => o.id === id);
  if (orderIndex === -1) {
    return res.status(404).json({ error: "Order not found" });
  }

  const order = orders[orderIndex];

  if (req.method === "GET") {
    return res.status(200).json({ order });
  }

  if (req.method === "PUT") {
    const { status } = req.body || {};
    if (!status) {
      return res.status(400).json({ error: "Status is required" });
    }

    order.status = status;
    order.updatedAt = new Date().toISOString();
    orders[orderIndex] = order;

    return res.status(200).json({ order });
  }

  res.setHeader("Allow", ["GET", "PUT"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}

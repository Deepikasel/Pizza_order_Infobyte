import Order from "../models/Order.js";

export const updateOrderStatus = async (req, res) => {
  const order = await Order.findById(req.params.id);
  order.status = req.body.status;
  await order.save();
  res.json({ msg: "Status updated" });
};

import Pizza from "../models/Pizza.js";

// GET all pizzas
export const getAllPizzas = async (req, res) => {
  try {
    const pizzas = await Pizza.find();
    res.json(pizzas);
  } catch (error) {
    res.status(500).json({ msg: "Failed to fetch pizzas" });
  }
};

// ADD pizza (admin only – optional)
export const addPizza = async (req, res) => {
  const { name, price, image } = req.body;
  try {
    const pizza = await Pizza.create({ name, price, image });
    res.json(pizza);
  } catch (error) {
    res.status(400).json({ msg: "Failed to add pizza" });
  }
};

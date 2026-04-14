import express from "express";
import * as Pizza from "../data/pizza.js";
import * as User from "../data/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const router = express.Router();

router.get("/", (req, res) => {
  const pizzas = Pizza.getPizzas();
  res.json(pizzas);
});

router.get("/:id", (req, res) => {
  const pizza = Pizza.getPizzaById(req.params.id);
  if (!pizza) return res.status(404).json({ error: "Pizza not found" });
  res.json(pizza);
});

router.post("/", (req, res) => {
  const { nev, leiras, ar, imageUrl } = req.body;
  if (!nev || !leiras || !ar || !imageUrl)
    return res.status(400).json({ error: "Missing fields" });

  const result = Pizza.savePizza(nev, leiras, ar, imageUrl);
  res.status(201).json({ id: result.lastInsertRowid });
});

router.put("/:id", (req, res) => {
  const { nev, leiras, ar, imageUrl } = req.body;
  const id = req.params.id;
  const pizza = Pizza.getPizzaById(id);
  if (!pizza) return res.status(404).json({ error: "Pizza not found" });

  Pizza.updatePizza(
    id,

    nev || pizza.nev,
    leiras || pizza.leiras,
    ar || pizza.ar,
    imageUrl || pizza.imageUrl
  );
  res.json({ message: "Pizza updated" });
});

router.get("/my", (req, res) => {});

router.delete("/:id", (req, res) => {
  const id = req.params.id;
  const pizza = Pizza.getPizzaById(id);
  if (!pizza) return res.status(404).json({ error: "Pizza not found" });

  Pizza.deletePizza(id);
  res.json({ message: "Pizza deleted" });
});

export default router;

import db from "./data.js";

db.prepare(
  `CREATE TABLE IF NOT EXISTS pizzas(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nev TEXT,
    leiras TEXT,
    ar INTEGER,
    imageUrl TEXT,
    userId INTEGER,
    FOREIGN KEY (userId) REFERENCES users(id)
  )`
).run();

export const getPizzas = () => db.prepare("SELECT * FROM pizzas").all();

export const getPizzaById = (id) =>
  db.prepare("SELECT * FROM pizzas WHERE id = ?").get(id);

export const savePizza = (nev, leiras, ar, imageUrl, userId) =>
  db
    .prepare(
      "INSERT INTO pizzas (nev, leiras, ar, imageUrl, userId) VALUES (?, ?, ?, ?, ?)"
    )
    .run(nev, leiras, ar, imageUrl, userId);

export const updatePizza = (id, nev, leiras, ar, imageUrl, userId) =>
  db
    .prepare(
      "UPDATE pizzas SET nev = ?, leiras = ?, ar = ?, imageUrl = ?, userId = ? WHERE id = ?"
    )
    .run(nev, leiras, ar, imageUrl, userId, id);

export const deletePizza = (id) =>
  db.prepare("DELETE FROM pizzas WHERE id = ?").run(id);
import db from "./data.js";

db.prepare(`CREATE TABLE IF NOT EXISTS users(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    password TEXT
)`).run();

export const getUsers = () => db.prepare("SELECT id, name FROM users").all();

export const getUserById = (id) =>
  db.prepare("SELECT id, name FROM users WHERE id = ?").get(id);

export const getUserByName = (name) =>
  db.prepare("SELECT * FROM users WHERE name = ?").get(name);

export const saveUser = (name, password) =>
  db.prepare("INSERT INTO users (name, password) VALUES (?, ?)")
    .run(name, password);

export const updateUser = (id, name, password) =>
  db.prepare("UPDATE users SET name = ?, password = ? WHERE id = ?")
    .run(name, password, id);

export const deleteUser = (id) =>
  db.prepare("DELETE FROM users WHERE id = ?").run(id);

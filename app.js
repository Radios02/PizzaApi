import express from "express";
import cors from "cors";
import pizzasRoutes from "./routers/pizzasRoutes.js";
import userRoutes from "./routers/usersRoutes.js";
import "dotenv/config";


const PORT = process.env.PORT;
const app = express();

app.use(express.json());
app.use(cors());

app.use("/pizzas", pizzasRoutes);
app.use("/users", userRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

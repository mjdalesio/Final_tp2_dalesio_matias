import express from "express";
import dotenv from "dotenv";
import Routes from "./scr/routes/corredores.route.js"; 

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;


app.use(express.urlencoded({ extended: true }));
app.use(express.json());


app.use("/", new Routes().start());


app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
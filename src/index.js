
import express from "express";
import cors from "cors";
import piadas from "./mockData.js";

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(cors());

app.get("/piadas", (req, res) => {
    const ramdom = Math.floor(Math.random() * piadas.length);
    res.status(200).send(piadas[ramdom]);
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
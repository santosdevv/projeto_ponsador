import express from "express";
import cors from "cors";
import { errorHandler } from "./middleware/errorHandler.js";
import { conn } from "./config/sequelize.js";
import "./shared/database/associations.js"

import usuarioRouters from "./features/usuario/usuarioRoutes.js"
import pensamentoRoutes from "./features/pensamento/pensamentoRoutes.js"
import autenticacaoRoutes from "./features/autenticacao/autenticacaoRoutes.js"

const app = express();

conn.sync()

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(express.json());

//http://localhost:3333/api/v1/usuarios
app.use("/api/v1/usuarios", usuarioRouters)
app.use("/api/v1/pensamentos", pensamentoRoutes)
app.use("/api/v1/autenticacao", autenticacaoRoutes)

app.use((request, response) => {
  response.status(404).json({
    success: false,
    statusCode: 404,
    message: "Rota não encontrada",
  });
});

app.use(errorHandler)

export default app;

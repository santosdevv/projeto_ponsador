import { Router } from "express";
import { criarPensamento, listarPensamentos } from "./pensamentoController.js";

//middleware
import { verifyToken } from "../../middleware/verifyToken.js";

const router = Router();

router.get("/", verifyToken, listarPensamentos);
router.post("/", verifyToken, criarPensamento);

export default router;

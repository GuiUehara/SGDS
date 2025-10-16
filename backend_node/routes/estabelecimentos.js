import express from "express";
import {
    getEstabelecimentos,
    addEstabelecimento,
    updateEstabelecimento,
    deleteEstabelecimento
} from "../controllers/estabelecimentos.js";
const router = express.Router();
router.get("/", getEstabelecimentos);
router.post("/", addEstabelecimento);
router.put("/:id", updateEstabelecimento);
router.delete("/:id", deleteEstabelecimento);
export default router;
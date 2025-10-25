import express from "express";
import {
  createANote,
  deleteANote,
  getAllNote,
  updateANote,
  getNoteById
} from "../controllers/notesController.js ";

const router = express.Router();

router.get("/", getAllNote);
router.get("/:id", getNoteById);
router.post("/", createANote);
router.put("/:id", updateANote);
router.delete("/:id", deleteANote);

export default router;

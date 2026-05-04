import express from "express";
import { createNote, fetchAllNotes,deleteNote,updateNote } from "../controllers/notesControllers.js";

const router = express.Router();
router.get('/',createNote);
router.get("./",fetchAllNotes);
router.get("./delete/:id",deleteNote);
router.get("./post/:id",updateNote);




export default router
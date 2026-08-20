const express = require("express");
const router = express.Router();

const { createNote, getNotes,getNoteById,updateNote,deleteNote,searchNotes,togglePin} = require("../controllers/noteControllers");

// Create Note
router.post("/", createNote);
// Get Notes
router.get("/", getNotes);
// search router 
router.get("/search", searchNotes);
// Get Note by ID
router.get("/:id", getNoteById);
// Update Note by ID
router.put("/:id", updateNote);
// Delete Note by ID
router.delete("/:id", deleteNote);
// Search Notes
router.patch("/:id/pin", togglePin);

module.exports = router;
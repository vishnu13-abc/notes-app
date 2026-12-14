const express = require("express");
const Note = require("../models/Note");

const router = express.Router();

// READ: get all notes (newest first)
router.get("/", async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// CREATE: add a new note
router.post("/", async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || title.trim() === "") {
      return res.status(400).json({ error: "Title is required" });
    }

    const note = await Note.create({ title, content });
    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// UPDATE: change a note
router.put("/:id", async (req, res) => {
  try {
    const updates = {};
    if (req.body.title !== undefined) updates.title = req.body.title;
    if (req.body.content !== undefined) updates.content = req.body.content;

    const note = await Note.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!note) {
      return res.status(404).json({ error: "Note not found" });
    }
    res.json(note);
  } catch (error) {
    res.status(400).json({ error: "Invalid request" });
  }
});

// DELETE: remove a note
router.delete("/:id", async (req, res) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);

    if (!note) {
      return res.status(404).json({ error: "Note not found" });
    }
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: "Invalid request" });
  }
});

module.exports = router;
const Note = require('../models/Note');

// Get all notes
exports.getNotes = async (req, res) => {
    try {
        const notes = await Note.find({ user: req.user });
        res.json(notes);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Create a new note
exports.createNote = async (req, res) => {
    try {
        const newNote = new Note({ ...req.body, user: req.user });
        const savedNote = await newNote.save();
        res.status(201).json(savedNote);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Update a note
exports.updateNote = async (req, res) => {
    try {
        const updatedNote = await Note.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true }
        );
        res.json(updatedNote);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete a note
exports.deleteNote = async (req, res) => {
    try {
        await Note.findByIdAndDelete(req.params.id);
        res.json({ message: "Note deleted successfully! 🗑️" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
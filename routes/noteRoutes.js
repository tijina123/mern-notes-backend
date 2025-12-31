const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth'); // Import the guard
const { getNotes, createNote, updateNote, deleteNote } = require('../controllers/noteController');

// Add 'auth' to every route you want to protect
router.get('/', auth, getNotes);
router.post('/', auth, createNote);
router.put('/:id', auth, updateNote);
router.delete('/:id', auth, deleteNote);

module.exports = router;
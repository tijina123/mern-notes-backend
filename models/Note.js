const mongoose = require('mongoose');

// This defines what every 'Note' must look like
const NoteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true } // The Owner!
});

// We export this so we can use it in our server.js
module.exports = mongoose.model('Note', NoteSchema);


const express = require("express");
const app = express();

app.use(express.json());

// Middleware to read JSON request body

const notes = [];

app.post("/notes", (req, res) => {
    notes.push(req.body);

    res.status(201).json({
        message: "note added successfully"
    });
});
app.get("/notes", (req, res) => {
    res.status(200).json({
        message: "Notes fetched successfully",
        data: notes
    });
});


module.exports = app;
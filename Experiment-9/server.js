
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const Student = require("./models/Student");

const app = express();
app.use(express.json());

// Connect MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// POST: Add student
app.post("/students", async (req, res) => {
    const student = await Student.create(req.body);
    res.json(student);
});

// GET: Display students
app.get("/students", async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

// PUT: Update student
app.put("/students/:id", async (req, res) => {
    const student = await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(student);
});

// DELETE: Delete student
app.delete("/students/:id", async (req, res) => {
    const student = await Student.findByIdAndDelete(req.params.id);
    res.json(student);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});

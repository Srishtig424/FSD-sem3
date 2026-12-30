
use("studentDB");

// INSERT: Add student records
db.students.insertMany([
    { name: "Riya Sharma", age: 21, course: "CSE" },
    { name: "Aman Verma", age: 19, course: "IT" },
    { name: "Priya Singh", age: 22, course: "CSE" },
    { name: "Rahul Kumar", age: 20, course: "ECE" },
    { name: "Neha Gupta", age: 23, course: "CSE" }
]);

// READ: Find students older than 20
db.students.find({ age: { $gt: 20 } });

// UPDATE: Change Riya's age
db.students.updateOne(
    { name: "Riya Sharma" },
    { $set: { age: 25 } }
);

// DELETE: Delete Aman
db.students.deleteOne({ name: "Aman Verma" });

// Display remaining students
db.students.find();

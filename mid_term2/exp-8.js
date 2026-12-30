const { MongoClient } = require("mongodb");

// Replace this with your MongoDB Atlas connection string
const uri = "mongodb+srv://backend:8sb5KAWnfJ3svcqA@cluster0.xkxfnnn.mongodb.net/";

const client = new MongoClient(uri);

async function main() {
    try {
        await client.connect();
        console.log("MongoDB Connected Successfully!");

        const database = client.db("studentDB");
        const collection = database.collection("students");

        // INSERT
        await collection.insertMany([
            { name: "Riya Sharma", age: 21, course: "CSE" },
            { name: "Aman Verma", age: 19, course: "IT" },
            { name: "Priya Singh", age: 22, course: "CSE" },
            { name: "Rahul Kumar", age: 20, course: "ECE" },
            { name: "Neha Gupta", age: 23, course: "CSE" }
        ]);

        console.log("Students inserted!");

        // READ
        const students = await collection.find({ age: { $gt: 20 } }).toArray();
        console.log("Students older than 20:", students);

        // UPDATE
        await collection.updateOne(
            { name: "Riya Sharma" },
            { $set: { age: 25 } }
        );

        console.log("Student updated!");

        // DELETE
        await collection.deleteOne({ name: "Aman Verma" });

        console.log("Student deleted!");

    } catch (error) {
        console.error(error);
    } finally {
        await client.close();
    }
}

main();
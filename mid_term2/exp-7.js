const { MongoClient } = require("mongodb");

// MongoDB Atlas connection string
const uri = "mongodb+srv://backend:8sb5KAWnfJ3svcqA@cluster0.xkxfnnn.mongodb.net/";

const client = new MongoClient(uri);

async function main() {
    try {
        // Connect to MongoDB
        await client.connect();
        console.log("MongoDB Connected Successfully!");

        // Create database
        const database = client.db("studentDB");

        // Create collection
        await database.createCollection("students");

        console.log("Database studentDB created!");
        console.log("Collection students created!");

    } catch (error) {
        console.error(error);
    } finally {
        await client.close();
    }
}

main();
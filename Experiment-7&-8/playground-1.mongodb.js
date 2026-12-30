

// Experiment 7: Database and Collection

// Select database
use("studentDB");

// Create collection
db.createCollection("students");

// Display collections
db.getCollectionNames();

// Display databases
db.adminCommand({ listDatabases: 1 });
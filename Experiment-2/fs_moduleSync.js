const fs = require("fs");

// 1. Create a file and add content
try {
    fs.appendFileSync("hey.txt", "ok");
    console.log("File created successfully");
} catch (err) {
    console.log(err);
}


// 2. Rename the file
try {
    fs.renameSync("hey.txt", "hello.txt");
    console.log("File renamed successfully");
} catch (err) {
    console.log(err);
}


// 3. Copy the file
try {
    fs.copyFileSync("hello.txt", "hello1.txt");
    console.log("File copied successfully");
} catch (err) {
    console.log(err);
}


// 4. Read the file
try {
    const data = fs.readFileSync("hello.txt", "utf8");
    console.log("File content:", data);
} catch (err) {
    console.log(err);
}


// 5. Delete the copied file
try {
    fs.unlinkSync("hello1.txt");
    console.log("File deleted successfully");
} catch (err) {
    console.log(err);
}


// 6. Create a folder
try {
    fs.mkdirSync("./new-folder");
    console.log("Folder created successfully");
} catch (err) {
    console.log(err);
}


// 7. Delete the folder
try {
    fs.rmdirSync("./new-folder");
    console.log("Folder deleted successfully");
} catch (err) {
    console.log(err);
}
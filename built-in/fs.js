// const fs = require('fs');

// // ASYNCHRONOUS (Recommended - non-blocking)
// // Read a file
// fs.readFile('input.txt', 'utf8', (err, data) => {
//     if (err) {
//         console.error("Error reading file:", err);
//         return;
//     }
//     console.log("File content:", data);
// });

// console.log("This log happens FIRST, before the file is read!");



const fs = require('fs');

// ASYNCHRONOUS (Recommended - non-blocking)
// Read a file
fs.readFile('input.txt', 'utf8', (err, data) => {
    if (err) {
        console.error("Error reading file:", err);
        return;
    }
    console.log("File content:", data);

    // Write to a new file
    fs.writeFile('output.txt', data.toUpperCase(), (err) => {
        if (err) console.error("Error writing file:", err);
        else console.log("File written successfully!");
    });
});

console.log("This log happens FIRST, before the file is read!");

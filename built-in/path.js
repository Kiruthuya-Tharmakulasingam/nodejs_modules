const { log } = require('console');
const path = require('path');

// Why this is important:
const badPath = 'my-dir' + 'sub-dir' + 'file.txt'; // fragile
const goodPath = path.join('my-dir', 'sub-dir', 'file.txt');

console.log(goodPath); // On macOS/Linux: 'my-dir/sub-dir/file.txt'
// On Windows: 'my-dir\sub-dir\file.txt'

// Getting file info from a path
const filePath = '/users/jey/docs/letter.txt';
// const filePath = __filename; //change and check

console.log(path.isAbsolute(__dirname));

console.log(path.basename(filePath)); // 'letter.txt'
console.log(path.dirname(filePath));  // '/users/jey/docs'
console.log(path.extname(filePath));  // '.txt'

// Creating an absolute path to a public directory (very common in web servers)
const publicDirPath = path.resolve(__dirname, 'public');
console.log(publicDirPath);

console.log(path.isAbsolute(__dirname));

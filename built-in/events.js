const EventEmitter = require('events');

// 1. Create a class that extends EventEmitter
class MyEmitter extends EventEmitter { }

// 2. Instantiate the object
const myEmitter = new MyEmitter();

// 3. Register a listener for the 'greet' event
// This is like tuning your radio to the 'greet' station.
myEmitter.on('greet', (name) => {
    console.log(`Hello, ${name}!`);
});

// 4. Register a one-time listener for the 'welcome' event
myEmitter.once('welcome', () => {
    console.log('Welcome! This message will only appear once.');
});

// 5. Emit the 'greet' event. This will call the listener above.
myEmitter.emit('greet', 'Jeya'); // Output: Hello, Jeya!
myEmitter.emit('greet', 'Love');   // Output: Hello, Love!

// 6. Emit the 'welcome' event
myEmitter.emit('welcome'); // Output: Welcome! This message will only appear once.
myEmitter.emit('welcome'); // (No output, the listener was removed after first call)

console.log('Script is finished. Events are handled asynchronously.');
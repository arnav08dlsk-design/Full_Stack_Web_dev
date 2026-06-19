const express = require('express')
const app = express()
const port = 3000   

let counter = 0;

const myLogger = function (req, res, next) {
    counter++;
    console.log(`This page has been visited ${counter} times`);
    next();
}
app.get('/', myLogger, (req, res) => {
    res.send(`This page has been visited ${counter} times`);    
});

app.listen(port, () => {
  console.log(`http://127.0.0.1:${port}`);
}); 

/*
This code snippet is a simple Express.js server that counts the number of times the root URL ("/") has been visited. Here's a breakdown of how it works:
1. `const express = require('express')`: This line imports the Express library, which is a web application framework for Node.js.

2. `const app = express()`: This line creates an instance of an Express application, which will be used to define routes and handle incoming requests.

3. `const port = 3000`: This line sets the port number on which the server will listen for incoming requests.

4. `let counter = 0;`: This line initializes a counter variable to keep track of the number of visits to the root URL.

5. `app.get('/', (req, res) => { ... });`: This line defines a GET route for the root URL ("/"). When a request is made to this route, the callback function is executed.

6. Inside the callback function:
   - `counter++;`: This line increments the counter variable by 1 each time the root URL is visited.
   - `res.send(`This page has been visited ${counter} times`);`: This line sends a response back to the client, displaying the current value of the counter.

7. `app.listen(port, () => { ... });`: This line starts the server and makes it listen on the specified port (3000). The callback function is executed once the server is successfully running, and it logs a message to the console indicating that the server is accessible at `http://127.0.0.1:${port}`.   */
const express = require('express');
const userRouter = express();

userRouter.get('/user/:id', (req, res) => {
  res.send(`User ID: ${req.params.id}`);
});

userRouter.get('/user/logout', (req, res) => {
  res.send('<h1>User HAS logged out</h1>');
});

userRouter.get('/user/:id/profile', (req, res) => {
  res.send(`Profile of User ID: ${req.params.id}`);
});
port = 3000;
userRouter.listen(port, () => {console.log(`http://127.0.0.1:${port}`);});
/*
1. `const express = require('express');`
   - This line imports the Express library, which is a web application framework for Node.js. It allows us to create web servers and handle HTTP requests easily.

2. `const userRouter = express();`
   - Here, we create an instance of an Express application and assign it to the variable `userRouter`. This instance will be used to define routes and handle incoming requests.

3. `userRouter.get('/user/:id', (req, res) => { ... });`
   - This line defines a GET route for the path `/user/:id`. The `:id` part is a route parameter that can match any value. When a request is made to this route, the callback function is executed, which sends a response containing the user ID extracted from the URL.

4. `userRouter.get('/user/logout', (req, res) => { ... });`
   - This line defines another GET route for the                path `/user/logout`. When a request is made to this route, the callback function sends a response indicating that the user has logged out.

5. `userRouter.get('/user/:id/profile', (req, res) => { ... });`
   - This line defines a GET route for the path `/user/:id/profile`. Similar to the first route, it uses a route parameter `:id` to capture the user ID from the URL. The callback function sends a response containing the profile information of the user with the specified ID.

6. `port = 3000;`
   - This line assigns the value `3000` to the variable `port`, which will be used to specify the port number on which the server will listen for incoming requests.

7. `userRouter.listen(port, () => { ... });`
   - This line starts the server and makes it listen on the specified port (3000). The callback function is executed once the server is successfully running, and it logs a message to the console indicating that the server is accessible at `http:// */
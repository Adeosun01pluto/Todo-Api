const express = require('express');
const todoRoutes = require('./routes/todoRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Use the todo routes
app.use("/api/todos", todoRoutes);

// Simple root route
app.get('/', (req, res) => {
    res.send('Welcome to the Todo API!');
});


// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
const express = require('express');
const router = express.Router();
const todoController = require('../controllers/todoController');
const { validate } = require('../middleware/validate');


// List all todos
router.get('/', todoController.listTodos);
// Add a new todo with validation
router.post('/', validate('addTodo'), todoController.addTodo);
// Update an existing todo with validation
router.put('/:id', validate('updateTodo'), todoController.updateTodo);
// Delete a todo
router.delete('/:id', todoController.deleteTodo);

module.exports = router;
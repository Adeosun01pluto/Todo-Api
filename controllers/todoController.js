const fs = require('fs');
const { get } = require('http');
const path = require('path');
const {v4: uuidv4} = require('uuid');

const todosPath = path.join(__dirname, "..", "data", "todos.json");


// Helper function to read todos from the file 
const getTodos = () => {
    const data = fs.readFileSync(todosPath, 'utf-8');
    return JSON.parse(data);
}

// Helper function to write todos to the fule 
const saveTodos = (todos)=>{
    fs.writeFileSync(todosPath, JSON.stringify(todos, null, 2));
}


exports.addTodo = (req, res)=>{
    const {name} = req.body;
    const todos = getTodos();
    const newTodo = {
        id: uuidv4(),
        name,
        complete: false
    }
    todos.push(newTodo);
    saveTodos(todos);
    res.status(201).json(newTodo);
}

exports.listTodos = (req, res) => {
    const todos = getTodos();
    res.status(200).json(todos);
}

exports.updateTodo = (req, res) => {
    const {id} = req.params;
    const {name, completed} = req.body;
    let todos = getTodos();

    const todoIndex = todos.findIndex(t => t.id === id);
    if (todoIndex === -1) {
        return res.status(404).json({message: "Todo not found"});
    }   
    todos[todoIndex] = {
        ...todos[todoIndex],
        name : name!== undefined ? name : todos[todoIndex].name,
        completed : completed!== undefined ? completed : todos[todoIndex].completed
    }
    saveTodos(todos);
    res.status(200).json(todos[todoIndex]);
}

exports.deleteTodo = (req, res) =>{
    const {id} = req.params;
    let todos = getTodos();

    const initialLength = todos.length;
    todos = todos.filter(t => t.id !== id);
    if(todos.length === initialLength) {
        return res.status(404).json({message: "Todo not found"});
    }
    saveTodos(todos);
    res.status(204).send();
}
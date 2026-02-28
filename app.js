require('dotenv').config(); // Load environment variables from .env file        

const express = require('express');


const app = express();

// Middleware to parse JSON bodies most come before any other thing
app.use(express.json());

let todos = [
    { id: 1, task: 'Learn Node.js', completed: false },
    { id: 2, task: 'Build a CRUD API', completed: false }
];

app.get('/todos', (req, res) => {
    res.status(200).json(todos); //send array as JSON response inorder to put data in the body of the response of frontend
})

app.get('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id); //get id from request parameters and convert to integer
    const todo = todos.find(t => t.id === id); //find todo with matching id
    if (!todo) {
        return res.status(404).json({ message: 'Todo not found' }); //if todo not found, send 404 response
    }
    res.status(200).json(todo); //send found todo as JSON response
}); 




app.post('/todos', (req, res) => {
    const newTodo = { id: todos.length + 1, ...req.body }; //create new todo with id and task from request body
    todos.push(newTodo); //add new todo to the array
    
    if (!newTodo.task ||  !newTodo.task.trim()) { //check if task is missing or empty
        todos.pop(); //remove the new todo from the array if task is missing or empty
        return res.status(400).json({ error: 'Task is required' });
    }       
    res.status(201).json(newTodo); //send new todo as JSON response
});



app.patch('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id); //get id from request parameters and convert to integer
    const todo = todos.find(t => t.id === id); //find todo with matching id
    if (!todo) {
        return res.status(404).json({ message: 'Todo not found' }); //if todo not found, send 404 response
    }
    Object.assign(todo, req.body); //update todo with new data from request body
    res.status(200).json(todo); //send updated todo as JSON response
})

app.delete('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id); //get id from request parameters and convert to integer
    const initialLength = todos.length; //store initial length of todos array
    todos = todos.filter(t => t.id !== id); //remove todo with matching id from the array
    if (todos.length === initialLength) {
        return res.status(404).json({ errror: 'Todo not found' }); //if no todo was removed, send 404 response
    }
    res.status(204).send(); //send 204 No Content response if deletion was successful
});





const PORT = process.env.PORT || 3000; //get port from environment variable or use default 3000
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
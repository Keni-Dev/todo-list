const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://127.0.0.1:27017/todo-list')
    .then(() => console.log("Connected to Database!"))
    .catch(console.error);

const Todo = mongoose.model('Todo', {
    text: String,
    isComplete: { type: Boolean, default: false }
});

app.get('/todos', async (req, res) => {
    const todos = await Todo.find();

    res.json(todos);
})

app.post('/todo/new', async (req, res) => {
    const todo = new Todo({
        text: req.body.text
    })

    await todo.save()
    res.json(todo);
})

app.listen(3001, () => {
    console.log("Server started on port 3001")
})
import { useState, useEffect } from "react";

const API_BASE = 'http://localhost:3001';

function App() {
  const [todos, setTodos] = useState([]);
  const [popupActive, setPopupActive] = useState(false);
  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    GetTodos();
  }, []);

  const GetTodos = () => {
    fetch('http://localhost:3001/todos')
      .then(res => res.json())
      .then(data => setTodos(data))
      .catch(err => console.error("Error fetching todos:", err));
  }

  const addTodo = async () => {
    const data = await fetch(API_BASE + "/todo/new", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        text: newTodo
      })
    }).then(res=> res.json());

    setTodos([...todos, data]);

    setNewTodo("");
  }

  return (
    <div className="App"> 
      <h1>My Todo List hehehehe</h1>

      <div className="todos">
        { todos.length > 0 ? todos.map(todo => (
          <div className="todo" key={todo._id}>
            {/* <div className="checkbox"> </div> */}
            <div className="text"> {todo.text} </div>
          </div>
        )) : (
          <p>No tasks yet</p> 
        )}

        <div className="addPopup"> 
          <h3>Add Task</h3>
          <input 
            type="text"
            onChange={e => setNewTodo(e.target.value)}
            value = {newTodo}
          />
          <button onClick={addTodo}>Create Task</button>
        </div>

      </div>
    </div>
  )
}

export default App;
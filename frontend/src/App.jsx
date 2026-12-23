import { useState, useEffect } from "react";
import "./App.css";

function App() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");

    // Get tasks from backend
    const getTasks = async () => {
        const response = await fetch("http://localhost:5002/tasks");
        const data = await response.json();
        setTasks(data);
    };

    // Load tasks when page opens
    useEffect(() => {
        getTasks();
    }, []);

    // Add task
    const addTask = async () => {
        if (!title.trim()) return;

        await fetch("http://localhost:5002/tasks", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title })
        });

        setTitle("");
        getTasks();
    };

    // Delete task
    const deleteTask = async (id) => {
        await fetch(`http://localhost:5002/tasks/${id}`, {
            method: "DELETE"
        });

        getTasks();
    };

    return (
        <div>
            <h1>To-Do List</h1>

            <input
                type="text"
                placeholder="Enter a task"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <button onClick={addTask}>Add</button>

            <ul>
                {tasks.map((task) => (
                    <li key={task._id}>
                        {task.title}
                        <button onClick={() => deleteTask(task._id)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;
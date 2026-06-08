import { useState } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const [task, setTask] = useState("");

  const [tasks, setTasks] = useState([
    { text: "Submit the morning notes", completed: true },
    { text: "Water the lavender plant", completed: false },
    { text: "Read one chapter before bed", completed: false },
  ]);

  const addTask = () => {
    if (!task.trim()) return;

    setTasks([
      ...tasks,
      {
        text: task,
        completed: false,
      },
    ]);

    setTask("");
  };

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const deleteTask = (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
  };

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <div className="todo-card">
        <div className="header">
          <div>
            <h1>To-Do List</h1>
            <p>
              {tasks.filter((t) => !t.completed).length} things left to do
            </p>
          </div>

          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀" : "☾"}
          </button>
        </div>

        <div className="input-box">
          <input
            type="text"
            placeholder="Add a little task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button className="add-btn" onClick={addTask}>
            +
          </button>
        </div>

        {tasks.map((item, index) => (
          <div className="task" key={index}>
            <div
              className={`circle ${
                item.completed ? "completed-circle" : ""
              }`}
              onClick={() => toggleTask(index)}
            >
              {item.completed && "✓"}
            </div>

            <span className={item.completed ? "completed" : ""}>
              {item.text}
            </span>

            <button
              className="delete-btn"
              onClick={() => deleteTask(index)}
            >
              🗑
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
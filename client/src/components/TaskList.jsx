import { useEffect, useState } from "react";
import api from "../api.js";
import AddTaskForm from "./AddTaskForm.jsx";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTasks() {
      try {
        const res = await api.get("/tasks");
        const data = await res.json();
        setTasks(Array.isArray(data) ? data : []);
      } catch {
        setTasks([]);
      } finally {
        setLoading(false);
      }
    }
    loadTasks();
  }, []);

  async function handleAdd(title) {
    const res = await api.post("/tasks", { title });
    const newTask = await res.json();
    tasks.push(newTask);
    setTasks(tasks);
  }

  async function handleToggle(task) {
    const res = await api.patch(`/tasks/${task.id}`, { completed: !task.completed });
    const updated = await res.json();
    setTasks((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
  }

  async function handleDelete(task) {
    await api.delete(`/tasks/${task.id}`);
    setTasks((prev) => prev.filter((item) => item.id !== task.id));
  }

  if (loading) {
    return <p className="status">Loading tasks...</p>;
  }

  return (
    <div className="tasks">
      <AddTaskForm onAdd={handleAdd} />
      {tasks.length === 0 ? (
        <p className="status">No tasks yet.</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className={task.completed ? "completed" : ""}>
              <span className="task-title">{task.title}</span>
              <button onClick={() => handleToggle(task)}>
                {task.completed ? "Undo" : "Complete"}
              </button>
              <button onClick={() => handleDelete(task)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

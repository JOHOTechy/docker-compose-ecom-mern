import { useState, useEffect } from "react";
import axios from "axios";

const API = "/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch tasks
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const { data } = await axios.get(API);
      setTasks(data);
    } catch (err) {
      console.error("Failed to fetch tasks:", err);
    } finally {
      setLoading(false);
    }
  };

  // Add task
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const { data } = await axios.post(API, { title: title.trim() });
      setTasks((prev) => [data, ...prev]);
      setTitle("");
    } catch (err) {
      console.error("Failed to add task:", err);
    }
  };

  // Toggle completion
  const toggleTask = async (task) => {
    try {
      const { data } = await axios.put(`${API}/${task._id}`, {
        completed: !task.completed,
      });
      setTasks((prev) => prev.map((t) => (t._id === data._id ? data : t)));
    } catch (err) {
      console.error("Failed to update task:", err);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      console.error("Failed to delete task:", err);
    }
  };

  const completedCount = tasks.filter((t) => t.completed).length;

  const formatTime = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <span className="header__icon">✅</span>
        <h1 className="header__title">Task Manager</h1>
        <p className="header__subtitle">
          Organize your day — powered by MERN + Docker
        </p>
      </header>

      {/* Add Task Form */}
      <form className="task-form" onSubmit={handleSubmit} id="task-form">
        <input
          id="task-input"
          className="task-form__input"
          type="text"
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoComplete="off"
        />
        <button id="task-submit" className="task-form__btn" type="submit">
          Add Task
        </button>
      </form>

      {/* Stats */}
      {tasks.length > 0 && (
        <div className="stats">
          <div className="stats__chip">
            Total: <span>{tasks.length}</span>
          </div>
          <div className="stats__chip">
            Done: <span>{completedCount}</span>
          </div>
          <div className="stats__chip">
            Pending: <span>{tasks.length - completedCount}</span>
          </div>
        </div>
      )}

      {/* Task List */}
      {loading ? (
        <div className="loading">
          <div className="loading__spinner" />
        </div>
      ) : tasks.length === 0 ? (
        <div className="task-list--empty">
          <span className="task-list--empty__icon">📋</span>
          <p className="task-list--empty__text">
            No tasks yet. Add one above!
          </p>
        </div>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <div
              key={task._id}
              className={`task-card ${
                task.completed ? "task-card--completed" : ""
              }`}
            >
              <button
                className={`task-card__checkbox ${
                  task.completed ? "task-card__checkbox--checked" : ""
                }`}
                onClick={() => toggleTask(task)}
                aria-label={
                  task.completed ? "Mark as incomplete" : "Mark as complete"
                }
              >
                {task.completed ? "✓" : ""}
              </button>

              <div className="task-card__content">
                <p className="task-card__title">{task.title}</p>
                <span className="task-card__time">
                  {formatTime(task.createdAt)}
                </span>
              </div>

              <button
                className="task-card__delete"
                onClick={() => deleteTask(task._id)}
                aria-label="Delete task"
              >
                🗑
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;

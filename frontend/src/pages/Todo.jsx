import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Plus, Trash2, ListTodo, AlertCircle } from "lucide-react";
import API from "../api";

const Todo = () => {
  const navigate = useNavigate();
  const [todos, setTodos] = useState([]);
  const [dragId, setDragId] = useState(null);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  const fetchTodos = async () => {
    try {
      const { data } = await API.get("/todos");
      setTodos(data);
    } catch (err) {
      setError("Could not load todos");
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const formatDateTime = (value) => {
    if (!value) return "N/A";
    return new Date(value).toLocaleString();
  };

  const addTodo = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      await API.post("/todos", { title });
      setTitle("");
      fetchTodos();
    } catch (err) {
      setError("Failed to add todo");
    }
  };

  const toggleTodo = async (todo) => {
    try {
      await API.put(`/todos/${todo._id}`, { completed: !todo.completed });
      fetchTodos();
    } catch (err) {
      setError("Failed to update todo");
    }
  };

  const deleteTodo = async (id) => {
    try {
      await API.delete(`/todos/${id}`);
      fetchTodos();
    } catch (err) {
      setError("Failed to delete todo");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const reorderTodos = async (sourceId, targetId) => {
    if (!sourceId || !targetId || sourceId === targetId) return;

    const items = [...todos];
    const sourceIndex = items.findIndex((item) => item._id === sourceId);
    const targetIndex = items.findIndex((item) => item._id === targetId);
    if (sourceIndex < 0 || targetIndex < 0) return;

    const [moved] = items.splice(sourceIndex, 1);
    items.splice(targetIndex, 0, moved);
    setTodos(items);

    try {
      await API.put("/todos/reorder/list", {
        orderedIds: items.map((item) => item._id),
      });
    } catch (err) {
      setError("Failed to reorder tasks");
      fetchTodos();
    }
  };

  return (
    <div className="container">
      <div className="top-row">
        <div>
          <h1 className="app-title">Trello ToDo</h1>
          <p className="subtitle" style={{marginBottom: 0}}>Create, manage, and complete your beautifully organized tasks.</p>
        </div>
        <button className="logout-btn" onClick={logout}>
          <LogOut size={16} /> Logout
        </button>
      </div>

      {error && (
        <p className="error">
          <AlertCircle size={18} /> {error}
        </p>
      )}

      <div className="todo-board">
        <div className="board-card">
          <h3><Plus size={20} /> Add New Task</h3>
          <form onSubmit={addTodo} className="add-form">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs to be done?"
            />
            <button className="add-btn" type="submit">
              <Plus size={18} /> Add Task
            </button>
          </form>
        </div>

        <div className="board-card">
          <h3><ListTodo size={20} /> Your Tasks</h3>
          <ul className="todo-list">
            {todos.map((todo) => (
              <li
                key={todo._id}
                className={`todo-item ${dragId === todo._id ? 'dragging' : ''}`}
                draggable
                onDragStart={(e) => {
                  setDragId(todo._id);
                  // Required for Firefox drag support
                  e.dataTransfer.effectAllowed = 'move';
                  e.dataTransfer.setData('text/plain', todo._id);
                }}
                onDragOver={(event) => event.preventDefault()}
                onDrop={() => {
                  reorderTodos(dragId, todo._id);
                  setDragId(null);
                }}
                onDragEnd={() => setDragId(null)}
              >
                <label className="todo-content">
                  <input
                    type="checkbox"
                    className="custom-checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo)}
                  />
                  <div>
                    <span className={`todo-title ${todo.completed ? "completed-title" : ""}`}>
                      {todo.title}
                    </span>
                    <div className="todo-meta">
                      <span>Added: {formatDateTime(todo.createdAt)}</span>
                      {todo.completed && <span> • Completed: {formatDateTime(todo.completedAt)}</span>}
                    </div>
                  </div>
                </label>
                <button className="delete-btn" onClick={() => deleteTodo(todo._id)} title="Delete Task">
                  <Trash2 size={16} />
                </button>
              </li>
            ))}
            {todos.length === 0 && (
              <div className="empty-state">
                <ListTodo size={48} color="#cbd5e1" />
                <p>No tasks yet. Start by adding your first task!</p>
              </div>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Todo;

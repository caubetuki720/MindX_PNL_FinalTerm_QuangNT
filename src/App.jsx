import { useState } from "react";
import "./App.css";

function App() {
  // danh sách công việc
  const [tasks, setTasks] = useState([
    { id: 1, name: "Do coding challenges", active: true },
    { id: 2, name: "Do coding challenges", active: true },
    { id: 3, name: "Do coding challenges", active: false }
  ]);

  // Nội dung ng nhập
  const [input, setInput] = useState("");

  // tab đc chọn
  const [tab, setTab] = useState("All");

  // lọc công việc theo tab đc chọn
  const filtered = tasks.filter(t =>
    tab === "All" || (tab === "Active" ? t.active : !t.active)
  );

  // Thêm tab
  const addTask = e => {
    e.preventDefault();

    if (!input.trim()) return;

    setTasks([
      ...tasks,
      { id: Date.now(), name: input, active: true }
    ]);

    setInput("");
  };

  // thay đổi trạng thái
  const toggleTask = id => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, active: !t.active } : t
    ));
  };

  // xóa 1 cv
  const deleteTask = id => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // Xóa all
  const deleteAll = () => {
    setTasks(tasks.filter(t => t.active));
  };

  return (
    <div className="container">
      <h1>#todo</h1>

      <div className="tabs">
        {["All", "Active", "Completed"].map(t => (
          <button
            key={t}
            className={tab === t ? "selected" : ""}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {tab !== "Completed" && (
        <form onSubmit={addTask} className="add-form">
          <input
            placeholder="add details"
            value={input}
            onChange={e => setInput(e.target.value)}
          />
          <button>Add</button>
        </form>
      )}

      {filtered.map(t => (
        <div className="task" key={t.id}>
          <label>
            <input
              type="checkbox"
              checked={!t.active}
              onChange={() => toggleTask(t.id)}
            />

            <span className={!t.active ? "done" : ""}>
              {t.name}
            </span>
          </label>

          {tab === "Completed" && (
            <button
              className="delete-one"
              onClick={() => deleteTask(t.id)}
            >
              🗑
            </button>
          )}
        </div>
      ))}

      {tab === "Completed" && (
        <button className="delete-all" onClick={deleteAll}>
          🗑 delete all
        </button>
      )}
    </div>
  );
}

export default App;

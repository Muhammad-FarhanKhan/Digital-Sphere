import React, { useState, useEffect, useRef } from "react";
import "../Dashboard/dashboard.css";
import "../Dashboard/responsiveDashboard.css";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, setCurrentUser, getUsers, saveUsers } from "../utils/auth";

const Dashboard = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUserState] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    priority: "",
    status: "Pending",
    project: "",
    startDate: "",
    dueDate: "",
  });
  const [editIndex, setEditIndex] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [filter, setFilter] = useState("All");

  const tasksPerPage = 10;
  const dragStartIndex = useRef(null);

  // Load current user
  useEffect(() => {
    const user = getCurrentUser();
    if (!user) {
      navigate("/login");
      return;
    }
    setCurrentUserState(user);
    setTasks(user.tasks || []);
  }, [navigate]);

  // Save tasks to localStorage
  useEffect(() => {
    if (!currentUser) return;

    const users = getUsers();
    const index = users.findIndex(u => u.email === currentUser.email);

    if (index !== -1) {
      users[index].tasks = tasks;
      saveUsers(users);
      setCurrentUser(users[index]);
    }

    // ✅ Fix: page reset if last item deleted
    if (tasks.length <= (currentPage - 1) * tasksPerPage && currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }

  }, [tasks, currentUser, currentPage]);

  // Input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add / Edit task
  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, priority, status, project, startDate, dueDate } = formData;

    if (!name || !priority || !status || !project || !startDate || !dueDate) {
      alert("Please fill all fields!");
      return;
    }

    if (editIndex !== null) {
      const updated = [...tasks];
      updated[editIndex] = formData;
      setTasks(updated);
      setEditIndex(null);
    } else {
      setTasks([...tasks, formData]);
    }

    setFormData({
      name: "",
      priority: "",
      status: "Pending",
      project: "",
      startDate: "",
      dueDate: "",
    });

    setShowForm(false);
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setFormData(tasks[index]);
    setShowForm(true);
  };

  const handleDelete = (index) => {
    if (window.confirm("Delete this task?")) {
      const updated = [...tasks];
      updated.splice(index, 1);
      setTasks(updated);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    window.dispatchEvent(new Event("authChanged"));
    navigate("/login");
  };

  // Drag & Drop
  const handleDragStart = (index) => {
    dragStartIndex.current = index;
  };

  const handleDrop = (index) => {
    if (dragStartIndex.current === index) return;

    const updated = [...tasks];
    const dragged = updated[dragStartIndex.current];

    updated.splice(dragStartIndex.current, 1);
    updated.splice(index, 0, dragged);

    setTasks(updated);
  };

  // Filter tasks
  const filteredTasks = tasks.filter(task =>
    filter === "All" ? true : task.status === filter
  );

  // Pagination
  const indexOfLast = currentPage * tasksPerPage;
  const indexOfFirst = indexOfLast - tasksPerPage;
  const currentTasks = filteredTasks.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);

  return (
    <div className="container">

      {/* Sidebar */}
      <div className="sidebar">
        <div className="menu">
          <button>DASHBOARD</button>
        </div>

        <div className="logout">
          <button onClick={handleLogout}>LOGOUT</button>
        </div>
      </div>

      {/* Content */}
      <div className="content">

        {/* Top Boxes */}
        <div className="top-boxes">
          <div className="box" id="blue">
            <h3>Total Tasks</h3>
            <p>{tasks.length}</p>
          </div>

          <div className="box" id="green">
            <h3>Completed Tasks</h3>
            <p>{tasks.filter(t => t.status === "Completed").length}</p>
          </div>

          <div className="box" id="orange">
            <h3>Pending Tasks</h3>
            <p>{tasks.filter(t => t.status === "Pending").length}</p>
          </div>
        </div>

        {/* Action Bar */}
        <div className="action-bar">
          <button className="add-btn" onClick={() => setShowForm(true)}>
            Add New Task
          </button>

          <div className="filters">
            {["All", "Pending", "Completed"].map(f => (
              <button
                key={f}
                className={filter === f ? "active" : ""}
                onClick={() => {
                  setFilter(f);
                  setCurrentPage(1);
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Form */}
        {showForm && (
          <form className="task-form" onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Task Name" value={formData.name} onChange={handleChange} required />

            <select name="priority" value={formData.priority} onChange={handleChange} required>
              <option value="">Select Priority</option>
              <option className="priority-low" value="Low">Low</option>
              <option className="priority-medium" value="Medium">Medium</option>
              <option className="priority-high" value="High">High</option>
            </select>

            <select name="status" value={formData.status} onChange={handleChange}>
              <option>Pending</option>
              <option>Completed</option>
            </select>

            <input type="text" name="project" placeholder="Project" value={formData.project} onChange={handleChange} required />
            <label className="date">Start Date</label>
            <input  type="date" name="startDate" value={formData.startDate} onChange={handleChange} required />
             <label className="date">Due Date</label>
            <input type="date" name="dueDate" value={formData.dueDate} onChange={handleChange} required />

            <button type="submit">
              {editIndex !== null ? "Save Changes" : "Add Task"}
            </button>

            <button type="button" onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </form>
        )}

        {/* Table */}
        <table className="task-table">
          <thead>
            <tr>
              <th>Task Name</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Project</th>
              <th>Start Date</th>
              <th>Due Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {currentTasks.map((t, i) => (
              <tr
                key={i}
                draggable
                onDragStart={() => handleDragStart(indexOfFirst + i)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleDrop(indexOfFirst + i)}
              >
                <td>{t.name}</td>
                <td className="priority">{t.priority}</td>
                <td className={t.status === "Completed" ? "status-completed" : "status-pending"}>
                  {t.status}
                </td>
                <td>{t.project}</td>
                <td>{t.startDate}</td>
                <td>{t.dueDate}</td>
                <td>
                  <button className="edit-btn" onClick={() => handleEdit(indexOfFirst + i)}>✏️</button>
                  <button className="delete-btn" onClick={() => handleDelete(indexOfFirst + i)}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="footer">
          <div className="left-buttons">
            <button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>Prev</button>

            <span style={{ padding: "0 8px", color: "white",  }}>
              {currentPage} / {totalPages || 1}
            </span>

            <button disabled={currentPage === totalPages || totalPages === 0} onClick={() => setCurrentPage(currentPage + 1)}>Next</button>
          </div>

          <div className="copyright">
            © 2026 SmartTask Manager | All Rights Reserved
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
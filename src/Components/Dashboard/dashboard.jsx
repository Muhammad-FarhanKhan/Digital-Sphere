import React, { useState, useEffect, useRef } from "react";
import "../Dashboard/dashboard.css";
import "../Dashboard/responsiveDashboard.css";
import { useNavigate } from "react-router-dom";
import {
  getCurrentUser,
  setCurrentUser,
  getUsers,
  saveUsers,
} from "../utils/auth";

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
    const index = users.findIndex((u) => u.email === currentUser.email);

    if (index !== -1) {
      users[index].tasks = tasks;
      saveUsers(users);
      setCurrentUser(users[index]);
    }

    // page reset if last item deleted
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
  const filteredTasks = tasks.filter((task) =>
    filter === "All" ? true : task.status === filter,
  );

  // Pagination
  const indexOfLast = currentPage * tasksPerPage;
  const indexOfFirst = indexOfLast - tasksPerPage;
  const currentTasks = filteredTasks.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);


  // HandleName
  const handleName = (e) => {
    const { name, value } = e.target;

    if (name === "name") {
      // Regex: ^[a-zA-Z\s]*$ (Sirf letters aur spaces)
      // .slice(0, 30) (Max length 30 characters)
      const onlyLetters = value.replace(/[^a-zA-Z\s]/g, "").slice(0, 30);

      setFormData((prev) => ({
        ...prev,
        [name]: onlyLetters,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // Handle ProjectName
  const handleProjectName = (e) => {
  const { name, value } = e.target;

  if (name === "project") {
    
    const filteredValue = value.replace(/[^a-zA-Z\s]/g, "");

   
    if (filteredValue.length <= 40) {
      setFormData({ ...formData, [name]: filteredValue });
    } else {
      alert("Maximum 40 characters allowed!"); // Option: User ko batane ke liye
    }
  } else {
    setFormData({ ...formData, [name]: value });
  }
};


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
            <h3>Completed</h3>
            <p>{tasks.filter((t) => t.status === "Completed").length}</p>
          </div>

          <div className="box" id="orange">
            <h3>Pending</h3>
            <p>{tasks.filter((t) => t.status === "Pending").length}</p>
          </div>
        </div>

        {/* Action Bar */}
        <div className="action-bar">
          <button className="add-btn" onClick={() => setShowForm(true)}>
            Add New Task
          </button>

          <div className="filters">
            {["All", "Pending", "Completed"].map((f) => (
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
            {/* Name Here */}
            <input
              type="text"
              name="name"
              placeholder="Task Name"
              value={formData.name}
              onChange={handleName}
              required
              minLength="3"
              maxLength="30"
              pattern="^[A-Za-z\s]+$"
              title="Only letters and spaces are allowed"
              autoComplete="off"
              className="task-input"
            />

            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              required
            >
              <option value="">Select Priority</option>
              <option className="priority-low" value="Low">
                Low
              </option>
              <option className="priority-medium" value="Medium">
                Medium
              </option>
              <option className="priority-high" value="High">
                High
              </option>
            </select>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option>Pending</option>
              <option>Completed</option>
            </select>

            <input
              type="text"
              name="project"
              placeholder="Project Name"
              value={formData.project}
              onChange={handleProjectName}
              minLength={3} 
              maxLength={40} 
              required
            />

            <label className="date">Start Date</label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
            />
            <label className="date">Due Date</label>
            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              required
            />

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
                <td data-label="Task Name">{t.name}</td>
                <td data-label="Priority" className="priority">
                  {t.priority}
                </td>
                <td
                  data-label="Status"
                  className={
                    t.status === "Completed"
                      ? "status-completed"
                      : "status-pending"
                  }
                >
                  {t.status}
                </td>
                <td data-label="Project">{t.project}</td>
                <td data-label="Start Date">{t.startDate}</td>
                <td data-label="Due Date">{t.dueDate}</td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(indexOfFirst + i)}
                  >
                    ✏️
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(indexOfFirst + i)}
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="footer">
          <div className="left-buttons">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Prev
            </button>

            <span style={{ padding: "0 8px", color: "white" }}>
              {currentPage} / {totalPages || 1}
            </span>

            <button
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Next
            </button>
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

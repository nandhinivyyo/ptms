import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("user");
    window.location.href = "/";
  }

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <header className="admin-header">
        <h1>PTMS Admin</h1>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </header>

      {/* Content */}
      <main className="admin-content">
        <h2>Admin Dashboard</h2>

        <div className="admin-cards">
          <div
            className="admin-card"
            onClick={() => navigate("/admin/create-classroom")}
          >
            <h3>Create Classroom</h3>
            <p>Create and manage classrooms for tests</p>
          </div>

          <div
            className="admin-card"
            onClick={() => navigate("/admin/classrooms")}
          >
            <h3>View Classrooms</h3>
            <p>View all classrooms and student details</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;

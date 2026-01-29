import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./StudentDashboard.css";

function StudentDashboard() {
  const navigate = useNavigate();
  const [tests, setTests] = useState([]);

  const loadAllTests = async () => {
    const res = await fetch("http://localhost:8080/api/student/tests");
    setTests(await res.json());
  };

  const loadDeptTests = async (dept) => {
    const res = await fetch(
      `http://localhost:8080/api/student/tests/department/${dept}`
    );
    setTests(await res.json());
  };

  return (
    <div className="student-page">
      <div className="student-container">
        <div className="student-header">
          <h2>Student Dashboard</h2>
          <button onClick={() => { localStorage.clear(); window.location.href = "/"; }}>
            Logout
          </button>
        </div>

        <div className="student-actions">
          <button onClick={loadAllTests}>View All Tests</button>
          <button onClick={() => loadDeptTests("CSE")}>CSE</button>
          <button onClick={() => loadDeptTests("ECE")}>ECE</button>
          <button onClick={() => loadDeptTests("IT")}>IT</button>
        </div>

        <div className="test-list">
          {tests.map(test => (
            <div className="test-card" key={test.id}>
              <h3>{test.title}</h3>
              <p>Dept: {test.classroom.department}</p>
              <p>Duration: {test.duration} mins</p>
              <button onClick={() => navigate(`/student/test/${test.id}`)}>
                Start Test
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;

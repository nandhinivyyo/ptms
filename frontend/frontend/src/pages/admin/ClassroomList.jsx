import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ClassroomList.css";

function ClassroomList() {
  const [classrooms, setClassrooms] = useState([]);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8080/api/admin/classroom")
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => setClassrooms(data))
      .catch(() => setError("Could not load classrooms"));
  }, []);

  return (
    <div className="classroom-page">
      <header className="app-header">
        <h1>Classrooms</h1>
      </header>

      <main className="classroom-content">
        {error && <p className="error-msg">{error}</p>}

        <div className="classroom-table">
          <div className="table-header">
            <span>Name</span>
            <span>Department</span>
            <span>Year</span>
            <span>Action</span>
          </div>

          {classrooms.map((c) => (
            <div className="table-row" key={c.id}>
              <span>{c.name}</span>
              <span>{c.department}</span>
              <span>{c.year}</span>
              <button
                className="btn-view"
                onClick={() =>
                  navigate(`/admin/classroom/${c.id}/tests`)
                }
              >
                View Tests
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default ClassroomList;

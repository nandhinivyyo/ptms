import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./Leaderboard.css";

function Leaderboard() {
  const { testId } = useParams();
  const [data, setData] = useState([]);
  const [deptFilter, setDeptFilter] = useState("ALL");

  useEffect(() => {
    fetch(`http://localhost:8080/api/leaderboard/test/${testId}`)
      .then(res => res.json())
      .then(setData);
  }, [testId]);

  const filtered =
    deptFilter === "ALL"
      ? data
      : data.filter(d => d.department === deptFilter);

  return (
    <div className="leaderboard-page">
      <div className="leaderboard-container">
        <h2 className="leaderboard-title">🏆 Leaderboard – Test {testId}</h2>

        <div className="leaderboard-actions">
          <select value={deptFilter} onChange={e => setDeptFilter(e.target.value)}>
            <option value="ALL">All</option>
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
            <option value="EEE">EEE</option>
            <option value="IT">IT</option>
          </select>

          <button
            onClick={() =>
              (window.location.href = `http://localhost:8080/api/leaderboard/test/${testId}/export`)
            }
          >
            Download Excel
          </button>
        </div>

        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Name</th>
              <th>Department</th>
              <th>Year</th>
              <th>Score</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row, i) => (
              <tr key={row.studentId}>
                <td>{i + 1}</td>
                <td>{row.studentName}</td>
                <td>{row.department}</td>
                <td>{row.year}</td>
                <td>{row.score}</td>
                <td>{row.disqualified ? "Disqualified" : "Qualified"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Leaderboard;

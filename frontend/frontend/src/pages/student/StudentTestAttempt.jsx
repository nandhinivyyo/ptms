import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./StudentTestAttempt.css";

function StudentTestAttempt() {
  const { testId } = useParams();
  const navigate = useNavigate();
  const student = JSON.parse(localStorage.getItem("user"));

  const TEST_DURATION_MINUTES = 5;
  const MAX_CHEAT = 3;

  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [warning, setWarning] = useState("");
  const [timeLeft, setTimeLeft] = useState(TEST_DURATION_MINUTES * 60);
  const [cheatCount, setCheatCount] = useState(0);

  const submittedRef = useRef(false);
  const handlingCheatRef = useRef(false);

  useEffect(() => {
    fetch(`http://localhost:8080/api/admin/questions/test/${testId}`)
      .then(res => res.json())
      .then(setQuestions);
  }, [testId]);

  const startTest = async () => {
    try {
      await document.documentElement.requestFullscreen();
      setStarted(true);
    } catch {
      setWarning("Fullscreen permission required");
    }
  };

  useEffect(() => {
    if (!started || submittedRef.current) return;
    if (timeLeft <= 0) submitTest("AUTO");

    const t = setInterval(() => setTimeLeft(v => v - 1), 1000);
    return () => clearInterval(t);
  }, [timeLeft, started]);

  const submitTest = async (mode) => {
    if (submittedRef.current) return;
    submittedRef.current = true;

    const res = await fetch("http://localhost:8080/api/student/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studentId: student.id,
        testId: Number(testId),
        answers
      })
    });

    const data = await res.json();
    setResult({ ...data, mode });
  };

  const formatTime = s =>
    `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  /* RESULT */
  if (result) {
    return (
      <div className="attempt-page center">
        <h2>Test Submitted ✅</h2>
        <p><strong>Score:</strong> {result.score}</p>
        <button onClick={() => navigate("/student")}>Back</button>
      </div>
    );
  }

  /* PRE START */
  if (!started) {
    return (
      <div className="attempt-page center">
        <h2>Test {testId}</h2>
        {warning && <p className="warning">{warning}</p>}
        <button className="primary-btn" onClick={startTest}>
          Start Test (Fullscreen)
        </button>
      </div>
    );
  }

  /* TEST */
  return (
    <div className="attempt-page">
      <div className="attempt-header">
        <h2>Test {testId}</h2>
        <span>⏱ {formatTime(timeLeft)}</span>
      </div>

      <p className="violation">Violations: {cheatCount}/{MAX_CHEAT}</p>

      <div className="question-container">
        {questions.map((q, i) => (
          <div className="question-card" key={q.id}>
            <p><strong>Q{i + 1}. {q.questionText}</strong></p>

            {["A", "B", "C", "D"].map(o => (
              <label key={o}>
                <input
                  type="radio"
                  checked={answers[q.id] === o}
                  onChange={() => setAnswers(a => ({ ...a, [q.id]: o }))}
                />
                {o}. {q[`option${o}`]}
              </label>
            ))}
          </div>
        ))}
      </div>

      <button className="primary-btn" onClick={() => submitTest("MANUAL")}>
        Submit Test
      </button>
    </div>
  );
}

export default StudentTestAttempt;

import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function StudentTestAttempt() {
  const { testId } = useParams();
  const navigate = useNavigate();
  const student = JSON.parse(localStorage.getItem("user"));

  const TEST_DURATION_MINUTES = 5; // later load from backend
  const MAX_CHEAT = 3;

  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [warning, setWarning] = useState("");
  const [timeLeft, setTimeLeft] = useState(TEST_DURATION_MINUTES * 60);
  const [cheatCount, setCheatCount] = useState(0);

  const submittedRef = useRef(false);
  const handlingCheatRef = useRef(false);

  /* ========================= LOAD QUESTIONS ========================= */
  useEffect(() => {
    fetch(`http://localhost:8080/api/admin/questions/test/${testId}`)
      .then((res) => res.json())
      .then(setQuestions)
      .catch(() => setError("Failed to load questions"));
  }, [testId]);

  /* ========================= START TEST ========================= */
  const startTest = async () => {
    try {
      await document.documentElement.requestFullscreen();
      setStarted(true);
    } catch {
      setWarning("⚠️ Please allow fullscreen to start the test");
    }
  };

  /* ========================= TIMER ========================= */
  useEffect(() => {
    if (!started || submittedRef.current) return;

    if (timeLeft <= 0) {
      autoSubmit();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, started]);

  /* ========================= CHEATING HANDLER ========================= */
  const registerCheating = (type) => {
    if (!started || submittedRef.current || handlingCheatRef.current) return;

    handlingCheatRef.current = true;

    fetch("http://localhost:8080/api/student/cheating", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studentId: student.id,
        testId: Number(testId),
        violationType: type,
      }),
    });

    setCheatCount((prev) => {
      const updated = prev + 1;
      setWarning(`⚠️ Cheating detected: ${type} (${updated}/${MAX_CHEAT})`);

      if (updated >= MAX_CHEAT) {
        setWarning("❌ Too many violations. Test auto-submitted.");
        autoSubmit();
      }
      return updated;
    });

    setTimeout(() => {
      handlingCheatRef.current = false;
      setWarning("");
    }, 3000);
  };

  /* ========================= BROWSER EVENTS ========================= */
  useEffect(() => {
    if (!started) return;

    const onBlur = () => registerCheating("TAB_SWITCH");
    const onCopy = () => registerCheating("COPY");
    const onPaste = () => registerCheating("PASTE");
    const onContext = (e) => {
      e.preventDefault();
      registerCheating("RIGHT_CLICK");
    };
    const onFullscreenChange = () => {
      if (started && !document.fullscreenElement) {
        registerCheating("FULLSCREEN_EXIT");
      }
    };

    window.addEventListener("blur", onBlur);
    document.addEventListener("copy", onCopy);
    document.addEventListener("paste", onPaste);
    document.addEventListener("contextmenu", onContext);
    document.addEventListener("fullscreenchange", onFullscreenChange);

    return () => {
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("copy", onCopy);
      document.removeEventListener("paste", onPaste);
      document.removeEventListener("contextmenu", onContext);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
    };
  }, [started]);

  /* ========================= SUBMIT ========================= */
  const autoSubmit = () => submitTest("AUTO");

  const submitTest = async (mode = "MANUAL") => {
    if (submittedRef.current) return;
    submittedRef.current = true;

    try {
      const res = await fetch("http://localhost:8080/api/student/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: student.id,
          testId: Number(testId),
          answers,
        }),
      });

      if (!res.ok) throw new Error();
      const data = await res.json();
      setResult({ ...data, mode });
    } catch {
      setError("Could not submit test");
    }
  };

  const formatTime = (s) =>
    `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  /* ========================= RESULT VIEW ========================= */
  if (result) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Test Submitted ✅</h2>
        {result.mode === "AUTO" && (
          <p style={{ color: "red", fontWeight: "bold" }}>
            ⏱️ Test was auto-submitted due to rule violations or time expiry
          </p>
        )}
        <p>
          <strong>Score:</strong> {result.score}
        </p>
        <button onClick={() => navigate("/student")}>Back to Dashboard</button>
      </div>
    );
  }

  /* ========================= PRE-START VIEW ========================= */
  if (!started) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Test {testId}</h2>
        <p style={{ color: "red", fontWeight: "bold" }}>
          ⚠️ Fullscreen is mandatory to start the test
        </p>
        {warning && <p style={{ color: "red" }}>{warning}</p>}
        <button onClick={startTest}>Start Test (Fullscreen)</button>
      </div>
    );
  }

  /* ========================= TEST VIEW ========================= */
  return (
    <div style={{ padding: 20 }}>
      <h2>Test {testId}</h2>
      <h3>⏱️ Time Left: {formatTime(timeLeft)}</h3>

      {warning && (
        <div style={{ background: "#fee2e2", padding: 10 }}>{warning}</div>
      )}

      <p style={{ color: cheatCount > 0 ? "red" : "green" }}>
        🚨 Violations: {cheatCount}/{MAX_CHEAT}
      </p>

      {questions.map((q, i) => (
        <div key={q.id} style={{ border: "1px solid #ccc", padding: 10 }}>
          <p>
            <strong>
              Q{i + 1}. {q.questionText}
            </strong>
          </p>

          {["A", "B", "C", "D"].map((o) => (
            <label key={o} style={{ display: "block" }}>
              <input
                type="radio"
                name={`q-${q.id}`}
                checked={answers[q.id] === o}
                onChange={() => setAnswers((a) => ({ ...a, [q.id]: o }))}
              />
              {o}. {q[`option${o}`]}
            </label>
          ))}
        </div>
      ))}

      <button onClick={() => submitTest("MANUAL")}>Submit Test</button>
    </div>
  );
}

export default StudentTestAttempt;

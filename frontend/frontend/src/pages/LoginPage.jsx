import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/api";
import "./LoginPage.css";


function LoginPage({ setUser }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleLogin(e) {
    e.preventDefault();
    setError("");

    try {
      const data = await login(email, password);

      // ✅ Save user in storage + app state
      localStorage.setItem("user", JSON.stringify(data));
      setUser(data);

      // ✅ SPA navigation (no reload)
      if (data.role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/student");
      }
    } catch (err) {
      setError(err.message || "Invalid email or password");
    }
  }

  return (
  <div className="login-page">
    <div className="login-container">
      <div className="login-left">
        <h1>PTMS</h1>
        <p>Placement Test Management System</p>
        <span>Secure • Fast • Reliable</span>
      </div>

      <div className="login-right">
        <h2>Login</h2>

        {error && <p className="login-error">{error}</p>}

        <form onSubmit={handleLogin} className="login-form">
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Sign In</button>
        </form>
      </div>
    </div>
  </div>
);


}

export default LoginPage;

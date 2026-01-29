import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

import LoginPage from "./pages/LoginPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import StudentDashboard from "./pages/student/StudentDashboard";
import CreateClassroom from "./pages/admin/CreateClassroom";
import ClassroomList from "./pages/admin/ClassroomList";
import CreateTest from "./pages/admin/CreateTest";
import TestList from "./pages/admin/TestList";
import StudentTestAttempt from "./pages/student/StudentTestAttempt";
import Leaderboard from "./pages/admin/Leaderboard";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // 🔥 KEY FIX

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false); // 🔥 auth resolved
  }, []);

  // ⏳ WAIT until auth is ready
  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading...</p>;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage setUser={setUser} />} />

        <Route
          path="/admin"
          element={
            user?.role === "ADMIN" ? <AdminDashboard /> : <Navigate to="/" />
          }
        />

        <Route
          path="/student"
          element={
            user?.role === "STUDENT" ? (
              <StudentDashboard />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        <Route
          path="/admin/create-classroom"
          element={
            user?.role === "ADMIN" ? <CreateClassroom /> : <Navigate to="/" />
          }
        />

        <Route
          path="/admin/classrooms"
          element={
            user?.role === "ADMIN" ? <ClassroomList /> : <Navigate to="/" />
          }
        />

        <Route
          path="/admin/classroom/:classroomId/tests"
          element={user?.role === "ADMIN" ? <TestList /> : <Navigate to="/" />}
        />

        <Route
          path="/admin/classroom/:classroomId/create-test"
          element={
            user?.role === "ADMIN" ? <CreateTest /> : <Navigate to="/" />
          }
        />

        <Route
          path="/student/test/:testId"
          element={
            user?.role === "STUDENT" ? (
              <StudentTestAttempt />
            ) : (
              <Navigate to="/" />
            )
          }
        />
        <Route
          path="/admin/leaderboard/test/:testId"
          element={
            user?.role === "ADMIN" ? <Leaderboard /> : <Navigate to="/" />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

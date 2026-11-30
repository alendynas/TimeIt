import { Link, Navigate, Outlet, Route, Routes } from "react-router-dom";
import Login from "./pages/Login/Login.jsx";
import Dashboard from "./pages/Dashboard/dashboard.jsx";
import MyTasks from "./pages/Tasks/MyTasks.jsx";
import Profile from "./pages/Profile/profile.jsx";

function RequireDemoLogin() {
  const signedIn = sessionStorage.getItem("timeit.demoSignedIn") === "true";
  return signedIn ? <Outlet /> : <Navigate to="/" replace />;
}

function PageMessage({ title, message }) {
  return (
    <main>
      <h1>{title}</h1>
      <p>{message}</p>
      <Link to="/dashboard">Back to dashboard</Link>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Login />} />

      <Route element={<RequireDemoLogin />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tasks" element={<MyTasks />} />
        <Route path="/profile" element={<Profile />} />
        <Route
          path="/calendar"
          element={<PageMessage title="Calendar" message="This page is in development." />}
        />
        <Route
          path="/time-tracking"
          element={<PageMessage title="Time Tracking" message="This page is in development." />}
        />
        <Route
          path="*"
          element={<PageMessage title="Page unavailable" message="This address has no page yet." />}
        />
      </Route>
    </Routes>
  );
}
import Dashboard from './pages/Dashboard/dashboard';
import { Routes, Route } from 'react-router-dom';
import Calendar from './pages/Calendar/Calendar';
import MyTasks from './pages/Tasks/MyTasks';
import Profile from './pages/Profile/profile';
import Login from './pages/Login/Login';

import ProtectedRoute from './routes/ProtectedRoute';

function App() {
  return (
    <Routes>

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/tasks" element={<MyTasks />} />
        <Route path="/profile" element={<Profile />} />
      </Route>
    </Routes>
  );
}

export default App;

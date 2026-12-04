import { useState } from "react";
import Login from "./components/Login.jsx";
import TaskList from "./components/TaskList.jsx";

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem("user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      return null;
    }
  });

  function handleLogin({ token: nextToken, user: nextUser }) {
    setToken(nextToken);
    setUser(nextUser);
    localStorage.setItem("token", nextToken);
    localStorage.setItem("user", JSON.stringify(nextUser));
  }

  function handleLogout() {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }

  if (!token || !user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>TaskBoard</h1>
        <div className="user-bar">
          <span>{user.username}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>
      <main>
        <TaskList />
      </main>
    </div>
  );
}

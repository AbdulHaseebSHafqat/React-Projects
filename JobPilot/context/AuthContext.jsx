
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("jobpilot-user");

    return savedUser ? JSON.parse(savedUser) : null;
  });

  function signup(userData) {
    setUser(userData);
    localStorage.setItem("jobpilot-user", JSON.stringify(userData));
  }

  function login(userData) {
    setUser(userData);
    localStorage.setItem("jobpilot-user", JSON.stringify(userData));
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("jobpilot-user");
  }

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

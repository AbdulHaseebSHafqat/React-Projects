
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("taskflow-user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Temporary demo credentials stored in memory
  const [credentials, setCredentials] = useState(null);

  function signup(userData) {
    const newUser = {
      fullName: userData.fullName,
      email: userData.email
    };

    setUser(newUser);

    // Save credentials in memory for this demo
    setCredentials({
      email: userData.email,
      password: userData.password
    });

    localStorage.setItem("taskflow-user", JSON.stringify(newUser));
  }

  function login(userData) {
    if (!credentials) return false;

    if (
      credentials.email === userData.email &&
      credentials.password === userData.password
    ) {
      const savedUser = localStorage.getItem("taskflow-user");

      if (!savedUser) return false;

      setUser(JSON.parse(savedUser));
      return true;
    }

    return false;
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("taskflow-user");
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        signup,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

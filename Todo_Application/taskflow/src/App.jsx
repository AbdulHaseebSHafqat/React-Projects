
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Sidebar from "./components/sidebar";
import { useAuth } from "./context/AuthContext";

import "./styles/global.css";
import "./styles/auth.css";

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();

  return isAuthenticated
    ? children
    : <Navigate to="/login" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Navigate to="/login" />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        <Route
          path="/dashboard"
          element={
              <ProtectedRoute>
                <div className="app-layout">
                  <Sidebar />
                  <Dashboard />
                </div>
              </ProtectedRoute>
            }
        />
        <Route
  path="/sidebar-preview"
  element={<Sidebar />}
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;

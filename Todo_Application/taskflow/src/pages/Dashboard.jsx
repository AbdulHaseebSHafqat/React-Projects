import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div>
      <h1>Welcome to TaskFlow!</h1>

      <h2>Hello, {user?.fullName}</h2>

      <button onClick={logout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
import "./Header.css";
import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  return (
    <header className="header">
      <h1>My Todo App</h1>
      <p>Manage your daily tasks</p>

      <nav>
        <button onClick={() => navigate("/")}>
          Home
        </button>

        <button onClick={() => navigate("/about")}>
          About Us
        </button>

        <button onClick={() => navigate("/contact")}>
          Contact Us
        </button>
      </nav>
    </header>
  );
}

export default Header;
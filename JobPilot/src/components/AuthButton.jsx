
import { ArrowRight } from "lucide-react";
import "../styles/auth.css";

function AuthButton({ children, type = "button", onClick }) {
  return (
    <button
      type={type}
      className="auth-button"
      onClick={onClick}
    >
      {children}
      <ArrowRight size={18} />
    </button>
  );
}

export default AuthButton;

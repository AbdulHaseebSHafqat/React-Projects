
import { ArrowRight } from "lucide-react";

function AuthButton({ children, type = "submit", onClick }) {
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
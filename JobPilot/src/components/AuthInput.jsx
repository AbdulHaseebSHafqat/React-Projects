
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import "../styles/auth.css";

function AuthInput({ label, type, name, placeholder, value, onChange }) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <div className="auth-input-group">
      <label htmlFor={name}>{label}</label>

      <div className="auth-input-wrapper">
        <input
          id={name}
          type={isPassword && showPassword ? "text" : type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />

        {isPassword && (
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    </div>
  );
}

export default AuthInput;

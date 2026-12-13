
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

function AuthInput({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  name
}) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <div className="auth-input-group">
      <label htmlFor={name}>{label}</label>

      <div className="auth-input-wrapper">
        <input
          id={name}
          name={name}
          type={
            isPassword && showPassword
              ? "text"
              : type
          }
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
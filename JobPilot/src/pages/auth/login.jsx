import { Link } from "react-router-dom";
import { useState } from "react";
import AuthLayout from "../../components/AuthLayout";
import AuthInput from "../../components/AuthInput";
import AuthButton from "../../components/AuthButton";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const { login } = useAuth();
  const navigate = useNavigate();
  const [rememberMe, setRememberMe] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

 function handleSubmit(e) {
  e.preventDefault();

  const savedUser = localStorage.getItem("jobpilot-user");

  if (!savedUser) {
    alert("Account not found! Please sign up first.");
    return;
  }

  const existingUser = JSON.parse(savedUser);

  if (existingUser.email !== formData.email) {
    alert("Email does not match!");
    return;
  }

  login(existingUser);

  alert("Login successful!");
  navigate("/dashboard");
}
  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Enter your details to access your account"
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <AuthInput
          label="Email Address"
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
        />

        <AuthInput
          label="Password"
          name="password"
          type="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
        />

        <div className="auth-options">
          <label className="remember-me">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            Remember me
          </label>

          <Link to="/forgot-password" className="forgot-password">
  Forgot Password?
</Link>
        </div>

        <AuthButton type="submit">Login</AuthButton>
      </form>

<div className="auth-footer">
  <p>
    Don't have an account?
    <Link to="/signup"> Sign Up</Link>
  </p>
</div>

    </AuthLayout>
  );
}

export default Login;

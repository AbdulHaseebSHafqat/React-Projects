
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../../components/AuthLayout";
import AuthInput from "../../components/AuthInput";
import AuthButton from "../../components/AuthButton";

function Signup() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const { signup } = useAuth();

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    signup({
      fullName: formData.fullName,
      email: formData.email,
    });

    alert("Account created successfully!");
  }

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Join JobPilot and start your job search journey"
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <AuthInput
          label="Full Name"
          type="text"
          name="fullName"
          placeholder="Enter your full name"
          value={formData.fullName}
          onChange={handleChange}
        />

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
          type="password"
          name="password"
          placeholder="Create a password"
          value={formData.password}
          onChange={handleChange}
        />

        <AuthInput
          label="Confirm Password"
          type="password"
          name="confirmPassword"
          placeholder="Confirm your password"
          value={formData.confirmPassword}
          onChange={handleChange}
        />

        <AuthButton type="submit">Create Account</AuthButton>
      </form>

      <div className="auth-footer">
        <p>
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>
      </div>
    </AuthLayout>
  );
}

export default Signup;

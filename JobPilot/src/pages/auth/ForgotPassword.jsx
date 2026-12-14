
import { useState } from "react";
import { Link } from "react-router-dom";

import AuthLayout from "../../components/AuthLayout";
import AuthInput from "../../components/AuthInput";
import AuthButton from "../../components/AuthButton";

function ForgotPassword() {
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    console.log("Reset password email:", email);
    alert("Password reset request submitted!");
  }

  return (
    <AuthLayout
      title="Forgot Password?"
      subtitle="Enter your email address and we'll help you reset your password."
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <AuthInput
          label="Email Address"
          type="email"
          name="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <AuthButton type="submit">
          Reset Password
        </AuthButton>
      </form>

      <div className="auth-footer">
        <p>
          Remember your password?
          <Link to="/login"> Back to Login</Link>
        </p>
      </div>
    </AuthLayout>
  );
}

export default ForgotPassword;

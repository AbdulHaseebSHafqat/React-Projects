import { useState } from "react";
import AuthLayout from "../../components/AuthLayout";
import AuthInput from "../../components/AuthInput";
import AuthButton from "../../components/AuthButton";

function Login() {

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log(formData);
  }

  return (
    <div>
         <AuthLayout
    title="Welcome Back"
    subtitle="Enter your details to access your account"
  >
      <form onSubmit={handleSubmit}>
        <AuthInput label="Email Address"
        type="email"
        name="email"
        placeholder="Enter Your mail"
        value={formData.email}
        onChange={handleChange}
        />
        <AuthInput label= "Password"
        name="password"
        type="password"
        placeholder="Enter your password"
        value={formData.password}
        onChange={handleChange}
        />
      </form>
      <AuthButton type="submit">Login</AuthButton>
      </AuthLayout>
    </div>
  );
}

export default Login;
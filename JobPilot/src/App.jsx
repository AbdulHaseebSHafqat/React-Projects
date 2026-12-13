// import Authlogo from "./components/Authlogo";


// function App() {
//   return (
//     <div>
//       <h1>Welcome to JobPilot</h1>
//       <p>Your AI-Powered Job Search Assistant</p>
//       <Authlogo/>
      
//     </div>
//   );
// }

// export default App;


// import AuthLogo from "./components/Authlogo";
// import AuthInput from "./components/AuthInput";
// import AuthButton from "./components/AuthButton";


// function App() {
//   return (
//     <div>
//       <AuthLogo />

//       <AuthInput
//         label="Email Address"
//         type="email"
//         placeholder="Enter your email"
//       />
//       <AuthInput
//   label="Password"
//   type="password"
//   name="password"
//   placeholder="Enter your password"
// />
// <AuthButton>Create Account</AuthButton>
//     </div>
//   );
// }

// export default App;


// import AuthLayout from "./components/AuthLayout";

// function App() {
//   return (
//     <AuthLayout
//       title="Welcome Back"
//       subtitle="Enter your details to access your account"
//     >
//       <p>Login form will come here.</p>
//     </AuthLayout>
//   );
// }

// export default App;

import Login from "./pages/auth/login";

function App() {
  return <Login />;
}

export default App;
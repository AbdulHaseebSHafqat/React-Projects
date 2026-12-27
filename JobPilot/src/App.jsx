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

// import Login from "./pages/auth/login";

// function App() {
//   return <Login />;
// }

// export default App;

// import Signup from "./pages/auth/signup";

// function App() {
//   return <Signup />;
// }

// export default App;

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/auth/login";
import Signup from "./pages/auth/signup";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashborad";
import Sidebar from "./components/dashboard/Sidebar";
import FindJobs from "./pages/FindJobs";
import SavedJobs from "./pages/SavedJobs";
import MyApplications from "./pages/MyApplications";
import ResumeProfile from "./pages/ResumeProfile";
import Settings from "./pages/Settings";
import AIAssistant from "./pages/AIAssistant";
import Analytics from "./pages/Analytics";
function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/Sidebar"
            element={
                    <Sidebar/>
 }
          />
          <Route
  path="/find-jobs"
  element={
    <ProtectedRoute>
      <FindJobs />
    </ProtectedRoute>
  }

/>
<Route
  path="/saved-jobs"
  element={
    <ProtectedRoute>
      <SavedJobs />
    </ProtectedRoute>
  }
/>
<Route
  path="/applications"
  element={
    <ProtectedRoute>
      <MyApplications />
    </ProtectedRoute>
  }
/>
<Route
  path="/resume-profile"
  element={
    <ProtectedRoute>
      <ResumeProfile />
    </ProtectedRoute>
  }
/>
<Route
  path="/settings"
  element={
    <ProtectedRoute>
      <Settings />
    </ProtectedRoute>
  }
/>
<Route
  path="/ai-assistant"
  element={
    <ProtectedRoute>
      <AIAssistant />
    </ProtectedRoute>
  }
/>
<Route
  path="/analytics"
  element={
    <ProtectedRoute>
      <Analytics />
    </ProtectedRoute>
  }
/>
        </Routes>
        
      </BrowserRouter>
    </div>
  )
}
export default App
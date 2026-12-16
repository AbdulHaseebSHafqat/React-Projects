
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";
import "./index.css";
import "./styles/global.css";

import { AuthProvider } from "./context/AuthContext";
import { SavedJobsProvider } from "./context/SavedJobsContext";
import { ApplicationsProvider } from "./context/ApplicationsContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <SavedJobsProvider>
        <ApplicationsProvider>
          <App />
        </ApplicationsProvider>
      </SavedJobsProvider>
    </AuthProvider>
  </StrictMode>
);

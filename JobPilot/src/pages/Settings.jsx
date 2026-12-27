
import { useState, useEffect } from "react";

import {
  UserRound,
  Bell,
  Moon,
} from "lucide-react";

import DashboardLayout from "../components/dashboard/DashboardLayout";
import { useAuth } from "../context/AuthContext";

function Settings() {
  const { user } = useAuth();

  // Load saved settings
  const [settings, setSettings] = useState(() => {
    const savedSettings = localStorage.getItem("jobpilot-settings");

    return savedSettings
      ? JSON.parse(savedSettings)
      : {
          emailNotifications: true,
          jobAlerts: true,
          darkMode: false,
        };
  });

  // Apply Dark Mode
  useEffect(() => {
    document.body.classList.toggle(
      "dark-mode",
      settings.darkMode
    );
  }, [settings.darkMode]);

  // Handle Setting Changes
  function handleToggle(e) {
    const { name, checked } = e.target;

    setSettings((prevSettings) => {
      const updatedSettings = {
        ...prevSettings,
        [name]: checked,
      };

      localStorage.setItem(
        "jobpilot-settings",
        JSON.stringify(updatedSettings)
      );

      return updatedSettings;
    });
  }

  return (
    <DashboardLayout>
      <div className="find-jobs-page">

        {/* Page Header */}
        <div className="find-jobs-header">
          <div>
            <h2>Settings</h2>
            <p>Manage your account and application preferences.</p>
          </div>
        </div>

        {/* Account Settings */}
        <div className="settings-card">
          <div className="settings-section-heading">
            <UserRound size={21} />

            <div>
              <h3>Account Information</h3>
              <p>Your JobPilot account details.</p>
            </div>
          </div>

          <div className="settings-account-info">
            <div>
              <span>Full Name</span>
              <p>{user?.fullName || "Not available"}</p>
            </div>

            <div>
              <span>Email Address</span>
              <p>{user?.email || "Not available"}</p>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="settings-card">
          <div className="settings-section-heading">
            <Bell size={21} />

            <div>
              <h3>Notifications</h3>
              <p>Choose which notifications you want to receive.</p>
            </div>
          </div>

          <div className="settings-option">
            <div>
              <h4>Email Notifications</h4>
              <p>Receive important updates through email.</p>
            </div>

            <label className="settings-toggle">
              <input
                type="checkbox"
                name="emailNotifications"
                checked={settings.emailNotifications}
                onChange={handleToggle}
              />
              <span className="settings-toggle-slider"></span>
            </label>
          </div>

          <div className="settings-option">
            <div>
              <h4>Job Alerts</h4>
              <p>Get notified about new job opportunities.</p>
            </div>

            <label className="settings-toggle">
              <input
                type="checkbox"
                name="jobAlerts"
                checked={settings.jobAlerts}
                onChange={handleToggle}
              />
              <span className="settings-toggle-slider"></span>
            </label>
          </div>
        </div>

        {/* Appearance Settings */}
        <div className="settings-card">
          <div className="settings-section-heading">
            <Moon size={21} />

            <div>
              <h3>Appearance</h3>
              <p>Manage your display preferences.</p>
            </div>
          </div>

          <div className="settings-option">
            <div>
              <h4>Dark Mode</h4>
              <p>Switch between light and dark appearance.</p>
            </div>

            <label className="settings-toggle">
              <input
                type="checkbox"
                name="darkMode"
                checked={settings.darkMode}
                onChange={handleToggle}
              />
              <span className="settings-toggle-slider"></span>
            </label>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}

export default Settings;

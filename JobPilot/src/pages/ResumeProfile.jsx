
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

import {
  UserRound,
  Mail,
  Save,
} from "lucide-react";

import DashboardLayout from "../components/dashboard/DashboardLayout";

function ResumeProfile() {
  const { user } = useAuth();

  // Load saved profile from localStorage
  const [profileData, setProfileData] = useState(() => {
    const savedProfile = localStorage.getItem("jobpilot-profile");

    return savedProfile
      ? JSON.parse(savedProfile)
      : {
          fullName: user?.fullName || "",
          email: user?.email || "",
          phone: "",
          location: "",
          professionalTitle: "",
        };
  });

  // Handle Input Changes
  function handleChange(e) {
    const { name, value } = e.target;

    setProfileData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  // Save Profile
  function handleSaveProfile(e) {
    e.preventDefault();

    localStorage.setItem(
      "jobpilot-profile",
      JSON.stringify(profileData)
    );

    alert("Profile saved successfully!");
  }

  return (
    <DashboardLayout>
      <div className="find-jobs-page">

        <div className="find-jobs-header">
          <div>
            <h2>Resume & Profile</h2>
            <p>Manage your personal information and resume.</p>
          </div>
        </div>

        {/* Profile Information */}
        <div className="profile-card">
          <div className="profile-avatar">
            <UserRound size={40} />
          </div>

          <div className="profile-info">
            <h3>{profileData.fullName || "Your Name"}</h3>

            <p>
              <Mail size={16} />
              {profileData.email || "your@email.com"}
            </p>
          </div>
        </div>

        {/* Profile Form */}
        <form className="profile-form" onSubmit={handleSaveProfile}>

          <h3>Edit Profile</h3>

          <div className="profile-form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              value={profileData.fullName}
              onChange={handleChange}
            />
          </div>

          <div className="profile-form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              value={profileData.email}
              disabled
            />
          </div>

          <div className="profile-form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={profileData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="profile-form-group">
            <label htmlFor="location">Location</label>
            <input
              id="location"
              type="text"
              name="location"
              placeholder="Enter your location"
              value={profileData.location}
              onChange={handleChange}
            />
          </div>

          <div className="profile-form-group">
            <label htmlFor="professionalTitle">
              Professional Title
            </label>
            <input
              id="professionalTitle"
              type="text"
              name="professionalTitle"
              placeholder="e.g. Frontend Developer"
              value={profileData.professionalTitle}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="save-profile-btn">
            <Save size={18} />
            Save Profile
          </button>

        </form>
      </div>
    </DashboardLayout>
  );
}

export default ResumeProfile;

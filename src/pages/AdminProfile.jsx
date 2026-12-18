
import { useState } from "react";
import { User, Mail, ShieldCheck, Building2, Pencil, Save } from "lucide-react";

function AdminProfile() {
  const [editing, setEditing] = useState(false);

  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem("studora_admin");
    return saved
      ? JSON.parse(saved)
      : {
          name: "Admin User",
          email: "admin@studora.com",
          role: "Administrator",
          department: "Academic Administration"
        };
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    localStorage.setItem("studora_admin", JSON.stringify(profile));
    setEditing(false);
    alert("Admin profile updated successfully!");
  };

  return (
    <div className="settings-page">
      <div className="dashboard-heading">
        <div>
          <h1>Admin Profile</h1>
          <p>View and manage your administrator information.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => editing ? handleSave() : setEditing(true)}
        >
          {editing ? <Save size={18} /> : <Pencil size={18} />}
          {editing ? "Save Profile" : "Edit Profile"}
        </button>
      </div>

      <div className="registration-card">
        <h2><User size={21} /> Personal Information</h2>

        <div className="form-group">
          <label>Full Name</label>
          <input
            name="name"
            value={profile.name}
            onChange={handleChange}
            disabled={!editing}
          />
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <input
            name="email"
            type="email"
            value={profile.email}
            onChange={handleChange}
            disabled={!editing}
          />
        </div>

        <div className="form-group">
          <label>Role</label>
          <input value={profile.role} disabled />
        </div>

        <div className="form-group">
          <label>Department</label>
          <input
            name="department"
            value={profile.department}
            onChange={handleChange}
            disabled={!editing}
          />
        </div>
      </div>

      <div className="registration-card">
        <h2><ShieldCheck size={21} /> Account Information</h2>
        <p><strong>Account Type:</strong> Administrator</p>
        <p><strong>Status:</strong> Active</p>
        <p><strong>Application:</strong> STUDORA</p>
      </div>
    </div>
  );
}

export default AdminProfile;

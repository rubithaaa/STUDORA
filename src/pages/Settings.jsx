
import {
  User,
  Building2,
  ShieldCheck,
  Info
} from "lucide-react";

function Settings() {
  return (
    <div className="settings-page">
      <div className="dashboard-heading">
        <div>
          <h1>Admin Settings</h1>
          <p>Manage your STUDORA application settings.</p>
        </div>
      </div>

      <div className="registration-card">
        <h2><User size={20} /> Admin Profile</h2>
        <p><strong>Name:</strong> Admin User</p>
        <p><strong>Role:</strong> Administrator</p>
        <p><strong>Application:</strong> STUDORA</p>
      </div>

      <div className="registration-card">
        <h2><Building2 size={20} /> Institution Details</h2>
        <p><strong>Institution:</strong> Student Management System</p>
        <p><strong>Department:</strong> Academic Administration</p>
      </div>

      <div className="registration-card">
        <h2><ShieldCheck size={20} /> Account Settings</h2>
        <p>Account security and administration options.</p>
        <p>Status: Active</p>
      </div>

      <div className="registration-card">
        <h2><Info size={20} /> System Information</h2>
        <p><strong>Application:</strong> STUDORA</p>
        <p><strong>Frontend:</strong> React.js</p>
        <p><strong>Backend:</strong> Node.js + Express.js</p>
        <p><strong>Database:</strong> MySQL</p>
      </div>
    </div>
  );
}

export default Settings;

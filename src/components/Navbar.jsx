
import { Search, Bell, ChevronDown, CalendarDays } from "lucide-react";

function Navbar() {
  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="navbar">
      <div className="navbar-welcome">
        <h2>Welcome back, Admin! 👋</h2>
        <p>Here's what's happening in your institution today.</p>
      </div>

      <div className="navbar-actions">
        <div className="navbar-search">
          <Search size={19} />
          <input type="text" placeholder="Search anything..." />
        </div>

        <button className="notification-btn" aria-label="Notifications">
          <Bell size={21} />
          <span className="notification-dot"></span>
        </button>

        <div className="navbar-date">
          <CalendarDays size={17} />
          <span>{today}</span>
        </div>

        <div className="navbar-user">
          <div className="profile-avatar">S</div>
          <div className="navbar-user-info">
            <strong>Admin</strong>
            <small>Administrator</small>
          </div>
          <ChevronDown size={16} />
        </div>
      </div>
    </header>
  );
}

export default Navbar;


import {
  LayoutDashboard,
  Users,
  UserPlus,
  Settings,
  LogOut,
  GraduationCap
} from "lucide-react";

function Sidebar({ activePage, setActivePage }) {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Students", icon: Users },
    { name: "Add Student", icon: UserPlus },
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <GraduationCap size={27} />
        </div>
        <h2>STUDORA</h2>
      </div>

      <p className="menu-label">MAIN MENU</p>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`menu-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <button className="menu-item">
          <Settings size={20} />
          <span>Settings</span>
        </button>

        <button className="menu-item">
          <LogOut size={20} />
          <span>Logout</span>
        </button>

        <div className="sidebar-profile">
          <div className="profile-avatar">S</div>
          <div>
            <strong>Admin User</strong>
            <small>Administrator</small>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;

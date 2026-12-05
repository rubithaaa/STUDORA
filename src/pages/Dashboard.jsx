
import {
  Users,
  UserCheck,
  Building2,
  UserPlus,
  ArrowUpRight,
  GraduationCap,
  Clock
} from "lucide-react";

import StatCard from "../components/StatCard";

function Dashboard({ students = [], setActivePage }) {
  const totalStudents = students.length;

  const activeStudents = students.filter(
    (student) => student.status === "Active"
  ).length;

  const departments = new Set(
    students.map((student) => student.department)
  ).size;

  const newAdmissions = students.filter((student) => {
    if (!student.createdAt) return false;

    const admissionDate = new Date(student.createdAt);
    const today = new Date();

    return (
      admissionDate.getMonth() === today.getMonth() &&
      admissionDate.getFullYear() === today.getFullYear()
    );
  }).length;

  const stats = [
    {
      title: "Total Students",
      value: totalStudents,
      change: "Registered students",
      icon: Users,
      color: "purple"
    },
    {
      title: "Active Students",
      value: activeStudents,
      change: "Currently enrolled",
      icon: UserCheck,
      color: "green"
    },
    {
      title: "Departments",
      value: departments,
      change: "Available departments",
      icon: Building2,
      color: "orange"
    },
    {
      title: "New Admissions",
      value: newAdmissions,
      change: "Added this month",
      icon: UserPlus,
      color: "blue"
    }
  ];

  return (
    <div className="dashboard-page">

      <div className="dashboard-heading">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Manage your students and track institutional activity.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => setActivePage("Add Student")}
        >
          <UserPlus size={18} />
          Add New Student
        </button>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            icon={stat.icon}
            color={stat.color}
          />
        ))}
      </div>

      <div className="welcome-banner">
        <div>
          <span className="banner-tag">STUDORA MANAGEMENT</span>
          <h2>Every Student Matters.</h2>
          <p>
            Organize student information, simplify administration
            and keep everything in one place.
          </p>

          <button
            className="banner-btn"
            onClick={() => setActivePage("Students")}
          >
            Explore Students <ArrowUpRight size={17} />
          </button>
        </div>

        <div className="banner-icon">
          <GraduationCap size={100} />
        </div>
      </div>

      <div className="recent-section">
        <div className="section-heading">
          <div>
            <h2>Recently Added Students</h2>
            <p>Your latest registered student records.</p>
          </div>

          <button
            className="view-all-btn"
            onClick={() => setActivePage("Students")}
          >
            View All <ArrowUpRight size={16} />
          </button>
        </div>

        {students.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <GraduationCap size={35} />
            </div>
            <h3>No students registered yet</h3>
            <p>Start by adding your first student to STUDORA.</p>
            <button
              className="primary-btn"
              onClick={() => setActivePage("Add Student")}
            >
              <UserPlus size={17} />
              Register Student
            </button>
          </div>
        ) : (
          <div className="recent-table-wrapper">
            <table className="student-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Roll Number</th>
                  <th>Department</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {[...students].slice(-5).reverse().map((student) => (
                  <tr key={student.id}>
                    <td>
                      <div className="student-name-cell">
                        <div className="student-avatar">
                          {student.name?.charAt(0).toUpperCase()}
                        </div>
                        <span>{student.name}</span>
                      </div>
                    </td>
                    <td>{student.rollNumber}</td>
                    <td>{student.department}</td>
                    <td>
                      <span className={`status-badge ${
                        student.status === "Active" ? "status-active" : "status-inactive"
                      }`}>
                        {student.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="dashboard-footer">
        <Clock size={15} />
        STUDORA Student Management System
      </div>

    </div>
  );
}

export default Dashboard;


import { useState } from "react";
import {
  Search,
  UserPlus,
  Pencil,
  Trash2,
  Users,
  Filter
} from "lucide-react";

function Students({ students, setActivePage, onEdit, onDelete }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");

  const departments = [
    "All",
    ...new Set(students.map((student) => student.department))
  ];

  const filteredStudents = students.filter((student) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
  String(student.name || "").toLowerCase().includes(search) ||
  String(student.rollNumber || "").toLowerCase().includes(search) ||
  String(student.email || "").toLowerCase().includes(search);

    const matchesDepartment =
      departmentFilter === "All" ||
      student.department === departmentFilter;

    return matchesSearch && matchesDepartment;
  });

  const handleDelete = (id, name) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${name}?`
    );

    if (confirmDelete) {
      onDelete(id);
    }
  };

  return (
    <div className="students-page">

      <div className="dashboard-heading">
        <div>
          <h1>Student Directory</h1>
          <p>View, search and manage all student records.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => setActivePage("Add Student")}
        >
          <UserPlus size={18} />
          Add Student
        </button>
      </div>

      <div className="directory-summary">
        <div className="directory-summary-icon">
          <Users size={25} />
        </div>
        <div>
          <h3>{students.length} Students</h3>
          <p>Total registered student records</p>
        </div>
      </div>

      <div className="directory-toolbar">
        <div className="directory-search">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search name, roll number or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="department-filter">
          <Filter size={18} />
          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
          >
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="directory-table-card">
        <div className="directory-table-heading">
          <h2>All Students</h2>
          <span>{filteredStudents.length} records found</span>
        </div>

        {filteredStudents.length === 0 ? (
          <div className="empty-state">
            <Users size={40} />
            <h3>No students found</h3>
            <p>Try another search or register a new student.</p>
          </div>
        ) : (
          <div className="recent-table-wrapper">
            <table className="student-table">
              <thead>
                <tr>
                  <th>Student Details</th>
                  <th>Roll Number</th>
                  <th>Department</th>
                  <th>Email</th>
                  <th>Year</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>
                      <div className="student-name-cell">
                        <div className="student-avatar">
                          {student.name.charAt(0).toUpperCase()}
                        </div>
                        <span>{student.name}</span>
                      </div>
                    </td>

                    <td>{student.rollNumber}</td>
                    <td>{student.department}</td>
                    <td>{student.email}</td>
                    <td>{student.year}</td>

                    <td>
                      <span className={`status-badge ${
                        student.status === "Active"
                          ? "status-active"
                          : "status-inactive"
                      }`}>
                        {student.status}
                      </span>
                    </td>

                    <td>
                      <div className="action-buttons">
                        <button
                          className="edit-btn"
                          title="Edit student"
                          onClick={() => onEdit(student)}
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          className="delete-btn"
                          title="Delete student"
                          onClick={() =>
                            handleDelete(student.id, student.name)
                          }
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}

export default Students;

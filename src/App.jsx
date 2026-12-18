
import { useEffect, useState } from "react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import AddStudent from "./pages/AddStudent";
import Settings from "./pages/Settings";
import AdminProfile from "./pages/AdminProfile";

import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent
} from "./services/api";

import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [toast, setToast] = useState("");
  const [loading, setLoading] = useState(true);

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3000);
  };

  // Fetch students from MySQL
  useEffect(() => {
    const loadStudents = async () => {
      try {
        const data = await getStudents();
        setStudents(data);
      } catch (error) {
        showToast(error.message || "Unable to load students");
      } finally {
        setLoading(false);
      }
    };

    loadStudents();
  }, []);

  // Add or update student
  const handleSaveStudent = async (studentData) => {
    try {
      if (editingStudent) {
        await updateStudent(editingStudent.id, studentData);
        setStudents((previous) =>
          previous.map((student) =>
            student.id === editingStudent.id
              ? { ...student, ...studentData }
              : student
          )
        );

        setEditingStudent(null);
        setActivePage("Students");
        showToast("Student updated successfully!");
      } else {
        await addStudent(studentData);

        const updatedStudents = await getStudents();
        setStudents(updatedStudents);

        setActivePage("Students");
        showToast("Student registered successfully!");
      }
    } catch (error) {
      showToast(error.message || "Unable to save student");
    }
  };

  // Edit student
  const handleEditStudent = (student) => {
    setEditingStudent(student);
    setActivePage("Add Student");
  };

  // Delete student
  const handleDeleteStudent = async (id) => {
    try {
      await deleteStudent(id);

      setStudents((previous) =>
        previous.filter((student) => student.id !== id)
      );

      showToast("Student deleted successfully!");
    } catch (error) {
      showToast(error.message || "Unable to delete student");
    }
  };

  const handleNavigate = (page) => {
    if (page === "Add Student") {
      setEditingStudent(null);
    }

    setActivePage(page);
  };

  const renderPage = () => {
    if (loading) {
      return <h2>Loading student records...</h2>;
    }

    switch (activePage) {
      case "Dashboard":
        return (
          <Dashboard
            students={students}
            setActivePage={handleNavigate}
          />
        );

      case "Students":
        return (
          <Students
            students={students}
            setActivePage={handleNavigate}
            onEdit={handleEditStudent}
            onDelete={handleDeleteStudent}
          />
        );

      case "Add Student":
        return (
          <AddStudent
            students={students}
            editingStudent={editingStudent}
            onSave={handleSaveStudent}
            onCancel={() => {
              setEditingStudent(null);
              setActivePage("Students");
            }}
          />
        );
        case "Settings":
  return <Settings />;  
  case "Admin Profile":
  return <AdminProfile />;

      default:
        return (
          <Dashboard
            students={students}
            setActivePage={handleNavigate}
          />
        );
    }
  };

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        setActivePage={handleNavigate}
      />

      <main className="main-content">
        <Navbar />

        <div className="page-content">
          {renderPage()}
        </div>
      </main>

      {toast && (
        <div className="toast-message">
          <span>✓</span>
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;

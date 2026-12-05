
import { useEffect, useState } from "react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import AddStudent from "./pages/AddStudent";

import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const [students, setStudents] = useState(() => {
    try {
      const savedStudents = localStorage.getItem("studora_students");
      return savedStudents ? JSON.parse(savedStudents) : [];
    } catch {
      return [];
    }
  });

  const [editingStudent, setEditingStudent] = useState(null);

  const [toast, setToast] = useState("");

  useEffect(() => {
    localStorage.setItem("studora_students", JSON.stringify(students));
  }, [students]);

  const showToast = (message) => {
    setToast(message);

    window.setTimeout(() => {
      setToast("");
    }, 3000);
  };

  const handleSaveStudent = (studentData) => {
    if (editingStudent) {
      setStudents((previous) =>
        previous.map((student) =>
          student.id === editingStudent.id
            ? { ...studentData, id: editingStudent.id }
            : student
        )
      );

      setEditingStudent(null);
      setActivePage("Students");
      showToast("Student details updated successfully!");
    } else {
      const newStudent = {
        ...studentData,
        id: crypto.randomUUID()
      };

      setStudents((previous) => [...previous, newStudent]);

      setActivePage("Students");
      showToast("Student registered successfully!");
    }
  };

  const handleEditStudent = (student) => {
    setEditingStudent(student);
    setActivePage("Add Student");
  };

  const handleDeleteStudent = (id) => {
    setStudents((previous) =>
      previous.filter((student) => student.id !== id)
    );

    showToast("Student deleted successfully!");
  };

  const handleNavigate = (page) => {
    if (page === "Add Student") {
      setEditingStudent(null);
    }

    setActivePage(page);
  };

  const renderPage = () => {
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

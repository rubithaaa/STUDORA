
import { useEffect, useState } from "react";
import {
  UserPlus,
  User,
  Mail,
  Phone,
  BookOpen,
  CalendarDays,
  MapPin,
  Save,
  RotateCcw
} from "lucide-react";

const initialForm = {
  name: "",
  rollNumber: "",
  email: "",
  phone: "",
  gender: "",
  department: "",
  year: "",
  dob: "",
  address: ""
};

function AddStudent({ students, editingStudent, onSave, onCancel }) {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        ...initialForm,
        ...editingStudent
      });
    } else {
      setFormData(initialForm);
    }

    setErrors({});
  }, [editingStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: ""
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    }

    if (!formData.rollNumber.trim()) {
      newErrors.rollNumber = "Roll number is required";
    } else {
      const duplicate = students.some(
        (student) =>
          student.rollNumber.toLowerCase() ===
            formData.rollNumber.trim().toLowerCase() &&
          student.id !== editingStudent?.id
      );

      if (duplicate) {
        newErrors.rollNumber = "This roll number already exists";
      }
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }

    if (!formData.gender) {
      newErrors.gender = "Please select gender";
    }

    if (!formData.department) {
      newErrors.department = "Please select department";
    }

    if (!formData.year) {
      newErrors.year = "Please select academic year";
    }

    if (!formData.dob) {
      newErrors.dob = "Date of birth is required";
    } else if (new Date(formData.dob) >= new Date()) {
      newErrors.dob = "Date of birth must be in the past";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const studentData = {
      ...formData,
      name: formData.name.trim(),
      rollNumber: formData.rollNumber.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      address: formData.address.trim(),
      status: editingStudent?.status || "Active",
      createdAt: editingStudent?.createdAt || new Date().toISOString()
    };

    onSave(studentData);
    setFormData(initialForm);
    setErrors({});
  };

  const handleReset = () => {
    setFormData(editingStudent ? {
      ...initialForm,
      ...editingStudent
    } : initialForm);

    setErrors({});
  };

  const inputField = (label, name, type = "text", Icon) => (
    <div className="form-group">
      <label htmlFor={name}>
        {label} <span>*</span>
      </label>

      <div className={`input-wrapper ${errors[name] ? "input-error" : ""}`}>
        {Icon && <Icon size={18} />}

        <input
          id={name}
          name={name}
          type={type}
          value={formData[name]}
          onChange={handleChange}
          placeholder={`Enter ${label.toLowerCase()}`}
          max={type === "date" ? new Date().toISOString().split("T")[0] : undefined}
        />
      </div>

      {errors[name] && (
        <small className="error-message">{errors[name]}</small>
      )}
    </div>
  );

  const selectField = (label, name, options, placeholder) => (
    <div className="form-group">
      <label htmlFor={name}>
        {label} <span>*</span>
      </label>

      <select
        id={name}
        name={name}
        value={formData[name]}
        onChange={handleChange}
        className={errors[name] ? "input-error" : ""}
      >
        <option value="">{placeholder}</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      {errors[name] && (
        <small className="error-message">{errors[name]}</small>
      )}
    </div>
  );

  return (
    <div className="registration-page">

      <div className="dashboard-heading">
        <div>
          <h1>{editingStudent ? "Edit Student" : "Student Registration"}</h1>
          <p>
            {editingStudent
              ? "Update the student's information below."
              : "Register a new student and add them to your institution."}
          </p>
        </div>
      </div>

      <div className="registration-card">

        <div className="form-card-heading">
          <div className="form-heading-icon">
            <UserPlus size={25} />
          </div>

          <div>
            <h2>Student Information</h2>
            <p>Please fill in all required details.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate>

          <div className="form-section-title">
            <User size={19} />
            <h3>Personal Details</h3>
          </div>

          <div className="form-grid">
            {inputField("Full Name", "name", "text", User)}
            {inputField("Roll Number", "rollNumber", "text", BookOpen)}
            {inputField("Email Address", "email", "email", Mail)}
            {inputField("Phone Number", "phone", "tel", Phone)}
            {selectField(
              "Gender",
              "gender",
              ["Male", "Female", "Other"],
              "Select gender"
            )}
            {inputField("Date of Birth", "dob", "date", CalendarDays)}
          </div>

          <div className="form-section-title">
            <BookOpen size={19} />
            <h3>Academic Details</h3>
          </div>

          <div className="form-grid">
            {selectField(
              "Department",
              "department",
              ["CSE", "IT", "ECE", "EEE", "Mechanical", "Civil", "AI & DS", "AI & ML"],
              "Select department"
            )}

            {selectField(
              "Academic Year",
              "year",
              ["1st Year", "2nd Year", "3rd Year", "4th Year"],
              "Select academic year"
            )}
          </div>

          <div className="form-section-title">
            <MapPin size={19} />
            <h3>Contact Information</h3>
          </div>

          <div className="form-group full-width">
            <label htmlFor="address">
              Residential Address <span>*</span>
            </label>

            <textarea
              id="address"
              name="address"
              rows="4"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter student's complete address..."
              className={errors.address ? "input-error" : ""}
            />

            {errors.address && (
              <small className="error-message">{errors.address}</small>
            )}
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="reset-btn"
              onClick={handleReset}
            >
              <RotateCcw size={17} />
              Reset
            </button>

            {editingStudent && (
              <button
                type="button"
                className="reset-btn"
                onClick={onCancel}
              >
                Cancel
              </button>
            )}

            <button type="submit" className="primary-btn">
              <Save size={18} />
              {editingStudent ? "Update Student" : "Register Student"}
            </button>
          </div>

        </form>
      </div>

    </div>
  );
}

export default AddStudent;

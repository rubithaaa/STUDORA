
const API_URL = "http://localhost:5000/api/students";

// Handle API responses
const handleResponse = async (response) => {
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
    }

    return data;
};

// GET: Fetch all students
export const getStudents = async () => {
    const response = await fetch(API_URL);
    return handleResponse(response);
};

// POST: Add a student
export const addStudent = async (student) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    });

    return handleResponse(response);
};

// PUT: Update a student
export const updateStudent = async (id, student) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    });

    return handleResponse(response);
};

// DELETE: Delete a student
export const deleteStudent = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    return handleResponse(response);
};

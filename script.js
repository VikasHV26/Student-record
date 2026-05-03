// Form elements
const form = document.getElementById('studentForm');
const nameInput = document.getElementById('name');
const usnInput = document.getElementById('usn');
const branchInput = document.getElementById('branch');
const marksInput = document.getElementById('marks');
const submitBtn = document.getElementById('submitBtn');
const resetBtn = document.getElementById('resetBtn');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const tableBody = document.getElementById('tableBody');
const alertContainer = document.getElementById('alertContainer');
const totalStudentsSpan = document.getElementById('totalStudents');

let editingId = null;
let allStudents = [];

// Load students on page load
document.addEventListener('DOMContentLoaded', () => {
    loadStudents();
});

// Form submission
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const studentData = {
        name: nameInput.value.trim(),
        usn: usnInput.value.trim(),
        branch: branchInput.value,
        marks: parseInt(marksInput.value)
    };

    // Validation
    if (!studentData.name || !studentData.usn || !studentData.branch || isNaN(studentData.marks)) {
        showAlert('Please fill in all fields correctly', 'error');
        return;
    }

    if (studentData.marks < 0 || studentData.marks > 100) {
        showAlert('Marks should be between 0 and 100', 'error');
        return;
    }

    if (editingId) {
        // Update existing student
        studentData.id = editingId;
        await updateStudent(studentData);
    } else {
        // Add new student
        await addStudent(studentData);
    }
});

// Reset form
resetBtn.addEventListener('click', () => {
    form.reset();
    editingId = null;
    submitBtn.textContent = 'Add Student';
});

// Search
searchBtn.addEventListener('click', async () => {
    const query = searchInput.value.trim();
    if (!query) {
        showAlert('Please enter a search query', 'error');
        return;
    }
    await searchStudent(query);
});

// Clear search
clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    loadStudents();
});

// Add student
async function addStudent(data) {
    try {
        const response = await fetch('api.php?action=add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok && result.success) {
            showAlert('Student added successfully!', 'success');
            form.reset();
            editingId = null;
            submitBtn.textContent = 'Add Student';
            loadStudents();
        } else {
            showAlert(result.error || 'Error adding student', 'error');
        }
    } catch (error) {
        showAlert('Error: ' + error.message, 'error');
    }
}

// Load students
async function loadStudents() {
    try {
        const response = await fetch('api.php?action=get');
        allStudents = await response.json();
        displayStudents(allStudents);
        updateStats();
    } catch (error) {
        showAlert('Error loading students: ' + error.message, 'error');
    }
}

// Search student
async function searchStudent(query) {
    try {
        const response = await fetch(`api.php?action=search&query=${encodeURIComponent(query)}`);
        const results = await response.json();
        displayStudents(results);
        updateStats();
    } catch (error) {
        showAlert('Error searching: ' + error.message, 'error');
    }
}

// Display students in table
function displayStudents(students) {
    tableBody.innerHTML = '';

    if (students.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="6" class="no-records">No records found</td></tr>';
        return;
    }

    students.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.usn}</td>
            <td>${student.branch}</td>
            <td>${student.marks}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editStudent(${student.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteStudent(${student.id})">Delete</button>
                </div>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Edit student
function editStudent(id) {
    const student = allStudents.find(s => s.id == id);
    if (!student) return;

    nameInput.value = student.name;
    usnInput.value = student.usn;
    branchInput.value = student.branch;
    marksInput.value = student.marks;
    editingId = id;
    submitBtn.textContent = 'Update Student';
    nameInput.focus();
}

// Update student
async function updateStudent(data) {
    try {
        const response = await fetch('api.php?action=update', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok && result.success) {
            showAlert('Student updated successfully!', 'success');
            form.reset();
            editingId = null;
            submitBtn.textContent = 'Add Student';
            loadStudents();
        } else {
            showAlert(result.error || 'Error updating student', 'error');
        }
    } catch (error) {
        showAlert('Error: ' + error.message, 'error');
    }
}

// Delete student
async function deleteStudent(id) {
    if (!confirm('Are you sure you want to delete this student?')) return;

    try {
        const response = await fetch(`api.php?action=delete&id=${id}`, {
            method: 'GET'
        });

        const result = await response.json();

        if (response.ok && result.success) {
            showAlert('Student deleted successfully!', 'success');
            loadStudents();
        } else {
            showAlert(result.error || 'Error deleting student', 'error');
        }
    } catch (error) {
        showAlert('Error: ' + error.message, 'error');
    }
}

// Show alert
function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    alertContainer.appendChild(alertDiv);

    setTimeout(() => {
        alertDiv.remove();
    }, 4000);
}

// Update stats
function updateStats() {
    totalStudentsSpan.textContent = allStudents.length;
}

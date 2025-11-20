// Initial Dummy Data (Simulating Database)
let students = [
    { id: 101, roll: "21BD1A0501", name: "Vamshi Badugu", dept: "CSE", gpa: 7.43 },
    { id: 102, roll: "21BD1A0545", name: "Arun Kumar", dept: "ECE", gpa: 8.10 }
];

// DOM Elements
const tableBody = document.querySelector("#studentTable tbody");
const modal = document.getElementById("studentModal");
const addBtn = document.getElementById("addStudentBtn");
const closeBtn = document.querySelector(".close");
const form = document.getElementById("studentForm");
const totalCount = document.getElementById("totalCount");

// --- Render Function ---
function renderTable() {
    tableBody.innerHTML = "";
    students.forEach((student, index) => {
        const row = `
            <tr>
                <td>${student.id}</td>
                <td><strong>${student.roll}</strong></td>
                <td>${student.name}</td>
                <td>${student.dept}</td>
                <td>${student.gpa}</td>
                <td>
                    <button class="delete-btn" onclick="deleteStudent(${index})">Delete</button>
                </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
    totalCount.innerText = students.length;
}

// --- Add Student Logic ---
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const newStudent = {
        id: 100 + students.length + 1,
        roll: document.getElementById("rollNo").value,
        name: document.getElementById("fullName").value,
        dept: document.getElementById("dept").value,
        gpa: document.getElementById("gpa").value
    };

    students.push(newStudent);
    renderTable();
    modal.style.display = "none";
    form.reset();
    alert("Student Added Successfully!");
});

// --- Modal Logic ---
addBtn.onclick = () => modal.style.display = "block";
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if(e.target == modal) modal.style.display = "none"; }

// --- Delete Logic ---
window.deleteStudent = (index) => {
    if(confirm("Are you sure you want to remove this record?")) {
        students.splice(index, 1);
        renderTable();
    }
}

// Init
renderTable();
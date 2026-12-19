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

// IDs stay unique when rows are removed during this session.
let nextId = Math.max(100, ...students.map(student => student.id)) + 1;

function renderTable() {
    tableBody.replaceChildren();
    students.forEach((student, index) => {
        const row = tableBody.insertRow();
        row.insertCell().textContent = student.id;
        const roll = document.createElement("strong");
        roll.textContent = student.roll;
        row.insertCell().append(roll);
        for (const value of [student.name, student.dept, student.gpa]) {
            row.insertCell().textContent = value;
        }
        const remove = document.createElement("button");
        remove.className = "delete-btn";
        remove.textContent = "Delete";
        remove.setAttribute("aria-label", "Delete record " + student.id);
        remove.addEventListener("click", () => deleteStudent(index));
        row.insertCell().append(remove);
    });
    totalCount.textContent = students.length;
}

// --- Add Student Logic ---
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const newStudent = {
        id: nextId++,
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
function deleteStudent(index) {
    if(confirm("Are you sure you want to remove this record?")) {
        students.splice(index, 1);
        renderTable();
    }
}

// Init
renderTable();
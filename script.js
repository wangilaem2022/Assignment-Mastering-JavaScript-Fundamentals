// ===================== Part 1: Variables & Conditionals =====================
let hospitalName = "CityCare Medical Complex Hospital";
let isOpen = true;

if (isOpen) {
  console.log(`${hospitalName} is open for service!`);
} else {
  console.log(`${hospitalName} is currently closed.`);
}

// ===================== Part 2: Functions =====================

// Function to greet user
function greetUser() {
  alert(`Welcome to ${hospitalName}!`);
}

// Function to add a new department
function addDepartment(departmentName) {
  const deptList = document.getElementById("departments-list");
  let li = document.createElement("li");
  li.textContent = departmentName;
  deptList.appendChild(li);
}

// ===================== Part 3: Loops =====================

// Loop through doctors and print names
const staffMembers = [
  "Dr. M.Opati – Cardiologist",
  "Dr. K.M Kinyua – Pediatrician",
  "Dr. Janet Kamau – Orthopedic Surgeon",
  "Dr. Wamalwa F – Obstetrics and Gynecology"
];

for (let i = 0; i < staffMembers.length; i++) {
  console.log(`Staff: ${staffMembers[i]}`);
}

// Loop to dynamically change background color of cards
const cards = document.getElementsByClassName("card");
for (let card of cards) {
  card.style.border = "1px solid #0066cc";
}

// ===================== Part 4: DOM Interactions =====================

// 1. Change title color when page loads
document.getElementById("site-title").style.color = "#0066cc";

// 2. Add click event to button
document.getElementById("book-btn").addEventListener("click", function() {
  greetUser();
  addDepartment("Radiology");
});

// 3. Dynamically update footer text
document.querySelector(".site-footer p").textContent += " | Serving the community with care.";
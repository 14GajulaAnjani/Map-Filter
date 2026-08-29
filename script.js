// Array of student objects (name, marks, class, address)
const students = [
    { name: "Salmaan Ahmed", marks: "38%", class: "3rd", address: "India" },
    { name: "Riya Sharma", marks: "85%", class: "10th", address: "123, ABC Colony, Delhi" },
    { name: "Rohan Patel", marks: "70%", class: "12th", address: "456, XYZ Street, Mumbai" },
    { name: "Priya Singh", marks: "95%", class: "8th", address: "789, PQR Nagar, Bangalore" },
    { name: "Ankit Gupta", marks: "60%", class: "9th", address: "101, LMN Road, Kolkata" },
    { name: "Neha Verma", marks: "80%", class: "11th", address: "222, DEF Avenue, Chennai" },
    { name: "Manoj Kumar", marks: "75%", class: "10th", address: "333, GHI Lane, Hyderabad" },
    { name: "Pooja Mishra", marks: "88%", class: "12th", address: "444, STU Colony, Pune" },
    { name: "Rajesh Singhania", marks: "92%", class: "9th", address: "555, VWX Street, Jaipur" },
    { name: "Sunita Jain", marks: "78%", class: "11th", address: "666, RST Road, Ahmedabad" },
    { name: "Jennifer Smith", marks: "87%", class: "10th Grade", address: "123 Maple Street, Anytown, USA" },
    { name: "Michael Johnson", marks: "75%", class: "9th Grade", address: "456 Oak Avenue, Sunnyville, USA" }
];

// Get HTML elements
const studentContainer = document.getElementById("studentContainer");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const resultHeading = document.getElementById("resultHeading");

// Render student cards using map()
function displayStudents(studentList) {

    if (studentList.length === 0) {
        studentContainer.innerHTML = `<p class="no-results">No students found.</p>`;
        return;
    }

    // map() transforms each student object into a card's HTML string
    const cardsArray = studentList.map((student) => {
        return `
            <div class="student-card">
                <p>Student Name: ${student.name}</p>
                <p>Marks: ${student.marks}</p>
                <p>Class: ${student.class}</p>
                <p>Address: ${student.address}</p>
            </div>
        `;
    });

    // join() combines the array of card strings into one string, set once
    studentContainer.innerHTML = cardsArray.join("");
}

// Show all students on page load
displayStudents(students);

// Search function using filter()
function searchStudents() {
    const searchText = searchInput.value.toLowerCase();

    // filter() returns only the students whose name matches the search text
    const filteredStudents = students.filter((student) => {
        return student.name.toLowerCase().includes(searchText);
    });

    resultHeading.innerText = searchText === ""
        ? "Search Results for All Students..."
        : "Search Results for " + searchInput.value + "...";

    displayStudents(filteredStudents);
}

// Trigger search on button click
searchButton.addEventListener("click", searchStudents);

// Trigger search live as user types (real-time filtering)
searchInput.addEventListener("input", searchStudents);
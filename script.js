// Show alerts for other buttons
function showMessage(action) {
    alert(action + " button clicked!");
}


const BASE_TRAINER_URL = "http://localhost:8080/trainer";
const BASE_SUBJECT_URL = "http://localhost:8080/subject";


// Toggle the Add Trainer form
function toggleForm() {
    const formDiv = document.getElementById("trainerForm");
    if (formDiv.style.display === "block") {
        formDiv.style.display = "none";
    } else {
        formDiv.style.display = "block";
        formDiv.scrollIntoView({ behavior: "smooth" }); // Scroll to form
    }
}

// Handle form submission
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("trainerFormElement");
    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Prevent actual submission
        alert("Trainer added successfully!");
        form.reset();
        document.getElementById("trainerForm").style.display = "none"; // Hide form after submit
    });
});
// Smooth scroll behavior
document.querySelectorAll('.navbar a').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

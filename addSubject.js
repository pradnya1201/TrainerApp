// Debug: check if JS is loaded
console.log("✅ addSubject.js loaded");

// ✅ Add Subject (POST API)
document.getElementById("subjectForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = document.getElementById("subjectName").value.trim();
  const description = document.getElementById("description").value.trim();

  if (!name || !description) {
    alert("⚠️ Please fill in all fields!");
    return;
  }

  try {
    const response = await fetch("http://localhost:8080/subject", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name, description: description })
    });

    if (response.ok) {
      alert("✅ Subject added successfully!");
    } else {
      alert("❌ Failed to add subject");
    }

    // Reset form fields
    document.getElementById("subjectForm").reset();
  } catch (error) {
    alert("⚠️ Error: " + error.message);
  }
});

// ✅ Get All Subjects (GET API)
async function getSubjects() {
  try {
    const response = await fetch("http://localhost:8080/subject");
    if (!response.ok) throw new Error("Failed to fetch subjects");

    const subjects = await response.json();
    const table = document.getElementById("subjectTable");
    const tbody = document.getElementById("subjectBody");
    tbody.innerHTML = "";

    if (subjects.length === 0) {
      alert("⚠️ No subjects found!");
      table.style.display = "none";
      return;
    }

    subjects.forEach(sub => {
      const row = `<tr>
                     <td>${sub.id}</td>
                     <td>${sub.name}</td>
                     <td>${sub.description}</td>
                   </tr>`;
      tbody.innerHTML += row;
    });

    table.style.display = "table";
  } catch (error) {
    alert("⚠️ Error: " + error.message);
  }
}

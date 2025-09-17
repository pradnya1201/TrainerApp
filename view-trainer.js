// Make sure this is exactly the same URL that works in Postman:
const BASE_TRAINER_URL = "http://localhost:8080/trainer";

// cache DOM nodes
const tbody = document.getElementById("trainerTableBody");
const viewBtn = document.querySelector(".view-btn");
const searchBtn = document.querySelector(".search-btn");
const input = document.getElementById("trainerIdInput");

// Fetch and display all trainers
async function fetchAllTrainers() {
  try {
    console.log("Fetching all trainers from:", BASE_TRAINER_URL);
    const response = await fetch(BASE_TRAINER_URL);
    console.log("GET status:", response.status);
    if (!response.ok) throw new Error(`GET failed: ${response.status}`);

    const trainers = await response.json();
    console.log("Trainers received:", trainers);
    renderTrainerTable(trainers);

    // clear search input when showing all
    if (input) input.value = "";
  } catch (err) {
    console.error("Error in fetchAllTrainers:", err);
    alert("Error loading trainers — see console for details.");
  }
}

// Fetch one trainer by ID
async function fetchTrainerById() {
  const id = input?.value?.trim();
  if (!id) return alert("Please enter a Trainer ID");

  try {
    const url = `${BASE_TRAINER_URL}/${id}`;
    console.log("Fetching trainer:", url);
    const response = await fetch(url);
    console.log("GET by id status:", response.status);

    if (response.status === 404) {
      renderTrainerTable([]); // show empty
      return alert("Trainer not found");
    }
    if (!response.ok) throw new Error(`GET by id failed: ${response.status}`);

    const trainer = await response.json();
    renderTrainerTable([trainer]);
  } catch (err) {
    console.error("Error in fetchTrainerById:", err);
    alert("Error fetching trainer — see console for details.");
  }
}

// Delete trainer by id (called from event handler below)
async function deleteTrainerById(id) {
  try {
    console.log("Deleting trainer id:", id);
    const response = await fetch(`${BASE_TRAINER_URL}/${id}`, { method: "DELETE" });
    console.log("DELETE status:", response.status);
    if (response.ok) {
      // success
      await fetchAllTrainers(); // refresh list
      return alert("Trainer deleted successfully");
    }

    // handle common error statuses
    if (response.status === 404) {
      return alert("Trainer not found (already deleted?)");
    }
    if (response.status === 405) {
      return alert("Method Not Allowed: check backend DELETE mapping");
    }
    // fallback
    throw new Error(`DELETE failed: ${response.status}`);
  } catch (err) {
    console.error("Error deleting trainer:", err);
    alert("Error deleting trainer — see console for details.");
  }
}

// Render trainers into table; use data-id on icon
function renderTrainerTable(trainers) {
  tbody.innerHTML = "";

  if (!trainers || trainers.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;">No trainers found</td></tr>`;
    return;
  }

  trainers.forEach(trainer => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${trainer.tId ?? ""}</td>
      <td>${trainer.name ?? ""}</td>
      <td>${trainer.email ?? ""}</td>
      <td>${trainer.phone ?? ""}</td>
      <td>${trainer.subject ?? ""}</td>
      <td>${trainer.address ?? ""}</td>
      <td style="text-align:center;">
        <i class="fa fa-trash delete-icon" data-id="${trainer.tId}" aria-hidden="true" title="Delete"></i>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// Event delegation for delete clicks (works even if elements are recreated)
tbody.addEventListener("click", function (e) {
  const icon = e.target.closest(".delete-icon");
  if (!icon) return;
  const id = icon.dataset.id;
  if (!id) return console.warn("delete clicked but no data-id found");

  if (confirm(`Are you sure you want to delete Trainer ID ${id}?`)) {
    deleteTrainerById(id);
  }
});

// Hook up buttons & enter key
if (viewBtn) viewBtn.addEventListener("click", fetchAllTrainers);
if (searchBtn) searchBtn.addEventListener("click", fetchTrainerById);
if (input) input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") { e.preventDefault(); fetchTrainerById(); }
});

// Load all trainers on page load (if you want that)
window.addEventListener("DOMContentLoaded", fetchAllTrainers);

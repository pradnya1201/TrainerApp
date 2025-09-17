document.addEventListener("DOMContentLoaded", function() {

  const tableBody = document.getElementById("subjectListBody");
  const viewBtn = document.querySelector(".view-btn");
  const searchBtn = document.querySelector(".search-btn");
  const searchInput = document.getElementById("searchSubject");
  const trainerBySubjectBtn = document.querySelector(".trainer-subject-btn");
  const trainerSubjectInput = document.getElementById("trainerSubject");

  // ---------- Render Functions ----------
  function renderSubjectsWithTrainers(data) {
    if (!data || data.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="4" style="text-align:center;">No data found</td></tr>`;
      return;
    }

    let html = "";
    data.forEach(item => {
      let trainersList = "-";
      if (item.trainerList && item.trainerList.length > 0) {
        trainersList = item.trainerList.map(t => t.name).join(", ");
      }

      html += `<tr>
        <td>${item.subj.sid || "-"}</td>
        <td>${item.subj.name || "-"}</td>
        <td>${item.subj.description || "-"}</td>
        <td>${trainersList}</td>
      </tr>`;
    });

    tableBody.innerHTML = html;
  }

  // ---------- Fetch Functions ----------
  // Load all subjects with trainers
  function loadAllSubjects() {
    fetch("http://localhost:8080/subject")
      .then(response => {
        if (!response.ok) throw new Error("Network response was not ok");
        return response.json();
      })
      .then(subjects => {
        // For each subject, fetch trainers (API 5)
        const promises = subjects.map(subj =>
          fetch(`http://localhost:8080/trainer/${subj.name}/topic`)
            .then(res => res.ok ? res.json() : [])
            .then(trainers => ({ subj, trainerList: trainers }))
        );
        return Promise.all(promises);
      })
      .then(data => renderSubjectsWithTrainers(data))
      .catch(error => console.error("Error:", error));
  }

  // Search subject by ID (API 8)
  function fetchSubjectById(id) {
    fetch(`http://localhost:8080/subject/${id}`)
      .then(response => {
        if (response.status === 404) throw new Error("Subject not found");
        return response.json();
      })
      .then(obj => {
        renderSubjectsWithTrainers([obj]); // obj = {subj, trainerList}
      })
      .catch(error => alert(error.message));
  }

  // Get trainers by subject name (API 5)
  function fetchTrainersBySubject(subjectName) {
    fetch(`http://localhost:8080/trainer/${subjectName}/topic`)
      .then(response => {
        if (response.status === 404) throw new Error("No trainers found for this subject");
        return response.json();
      })
      .then(trainers => {
        // Wrap in the same structure for rendering
        renderSubjectsWithTrainers([{ subj: { sid: "-", name: subjectName, description: "-" }, trainerList: trainers }]);
      })
      .catch(error => alert(error.message));
  }

  // ---------- Event Listeners ----------
  loadAllSubjects(); // Load all subjects on page load

  viewBtn.addEventListener("click", loadAllSubjects);

  searchBtn.addEventListener("click", function() {
    const id = searchInput.value.trim();
    if (!id) return alert("Please enter a Subject ID!");
    fetchSubjectById(id);
  });

  trainerBySubjectBtn.addEventListener("click", function() {
    const subject = trainerSubjectInput.value.trim();
    if (!subject) return alert("Please enter a Subject Name!");
    fetchTrainersBySubject(subject);
  });

});

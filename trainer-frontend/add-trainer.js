const BASE_TRAINER_URL = "http://localhost:8080/trainer";

document.getElementById("trainerFormElement").addEventListener("submit", async function(event) {
  event.preventDefault(); // prevent page reload

  const trainer = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    subject: document.getElementById("subject").value,
    address: document.getElementById("address").value,
  };

  try {
    const response = await fetch(BASE_TRAINER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(trainer),
    });

    if (!response.ok) throw new Error("Failed to add trainer");

    alert("✅ Trainer added successfully!");
    document.getElementById("trainerFormElement").reset(); // clear form
  } catch (err) {
    console.error(err);
    alert("❌ Error adding trainer. Check console for details.");
  }
});

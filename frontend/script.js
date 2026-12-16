// ================= ADD PATIENT =================
function addPatient() {

  const name = document.getElementById("pname").value;
  const age = document.getElementById("age").value;
  const disease = document.getElementById("disease").value;

  const hospital_id = localStorage.getItem("hospital_id");

  // Check login
  if (!hospital_id) {
    alert("Please login first");
    window.location.href = "login.html";
    return;
  }

  // Basic validation
  if (!name || !age || !disease) {
    alert("Please fill all fields");
    return;
  }

  fetch("http://localhost:3000/patients", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: name,
      age: age,
      disease: disease,
      hospital_id: hospital_id
    })
  })
  .then(response => response.json())
  .then(data => {

    if (data.success) {
      alert("Patient Added Successfully ✅");

      // Clear fields
      document.getElementById("pname").value = "";
      document.getElementById("age").value = "";
      document.getElementById("disease").value = "";

    } else {
      alert("Error Adding Patient ❌");
    }

  })
  .catch(error => {
    console.error(error);
    alert("Server Error ❌");
  });
}
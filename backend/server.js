console.log("Server started");

const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(express.json());
app.use(cors());

console.log("SERVER CLEAN VERSION RUNNING");


// ================= LOGIN =================
app.post("/login", (req, res) => {
  const { email, password, role } = req.body;

  if (role === "superadmin") {

    db.query(
      "SELECT * FROM super_admin WHERE email=? AND password=?",
      [email, password],
      (err, result) => {

        if (err) {
          console.log("Superadmin Login Error:", err);
          return res.json({ success: false });
        }

        if (result.length > 0) {
          res.json({ success: true, role: "superadmin" });
        } else {
          res.json({ success: false });
        }
      }
    );

  } else {

    db.query(
      "SELECT * FROM hospitals WHERE email=? AND password=?",
      [email, password],
      (err, result) => {

        if (err) {
          console.log("Hospital Login Error:", err);
          return res.json({ success: false });
        }

        if (result.length > 0) {
          res.json({
            success: true,
            role: "hospital",
            hospital_id: result[0].id
          });
        } else {
          res.json({ success: false });
        }
      }
    );
  }
});


// ================= ADD PATIENT =================
app.post("/patients", (req, res) => {
  const { name, age, disease, hospital_id } = req.body;

  db.query(
    "INSERT INTO patients (name, age, disease, hospital_id) VALUES (?, ?, ?, ?)",
    [name, age, disease, hospital_id],
    (err) => {
      if (err) {
        console.log("Add Patient Error:", err);
        return res.json({ success: false });
      }
      res.json({ success: true });
    }
  );
});


// ================= GET PATIENTS =================
app.get("/patients/:hospital_id", (req, res) => {
  const hospital_id = req.params.hospital_id;

  db.query(
    "SELECT * FROM patients WHERE hospital_id=?",
    [hospital_id],
    (err, result) => {
      if (err) {
        console.log("Get Patients Error:", err);
        return res.json([]);
      }
      res.json(result);
    }
  );
});


// ================= GET RESOURCES =================
app.get("/resources/:hospital_id", (req, res) => {
  const hospital_id = req.params.hospital_id;

  db.query(
    "SELECT * FROM resources WHERE hospital_id=?",
    [hospital_id],
    (err, result) => {
      if (err) {
        console.log("Get Resources Error:", err);
        return res.json([]);
      }
      res.json(result);
    }
  );
});


// ================= UPDATE RESOURCES =================
app.post("/resources/update", (req, res) => {
  const { hospital_id, beds, oxygen, blood, medicines } = req.body;

  db.query(
    "UPDATE resources SET beds=?, oxygen=?, blood=?, medicines=? WHERE hospital_id=?",
    [beds, oxygen, blood, medicines, hospital_id],
    (err) => {
      if (err) {
        console.log("Update Resources Error:", err);
        return res.json({ success: false });
      }
      res.json({ success: true });
    }
  );
});


// ================= ADD FOOD =================
app.post("/food", (req, res) => {
  const { patient_id, food_type, description, hospital_id } = req.body;

  db.query(
    "INSERT INTO food_recommendations (patient_id, food_type, description, hospital_id) VALUES (?, ?, ?, ?)",
    [patient_id, food_type, description, hospital_id],
    (err) => {
      if (err) {
        console.log("Add Food Error:", err);
        return res.json({ success: false });
      }
      res.json({ success: true });
    }
  );
});


// ================= GET FOOD =================
app.get("/food/:hospital_id", (req, res) => {
  const hospital_id = req.params.hospital_id;

  db.query(
    "SELECT * FROM food_recommendations WHERE hospital_id=?",
    [hospital_id],
    (err, result) => {
      if (err) {
        console.log("Get Food Error:", err);
        return res.json([]);
      }
      res.json(result);
    }
  );
});


// ================= ROOT =================
app.get("/", (req, res) => {
  res.send("Backend running successfully");
});


// ================= SERVER START =================
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
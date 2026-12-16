const express = require("express");
const router = express.Router();
const db = require("../db");

// ADD PATIENT
router.post("/patients", (req, res) => {
  const { name, age, hospital_id } = req.body;

  db.query(
    "INSERT INTO patients (name, age, hospital_id) VALUES (?, ?, ?)",
    [name, age, hospital_id],
    (err) => {
      if (err) res.json({ error: err });
      else res.json({ success: true });
    }
  );
});

// GET PATIENTS
router.get("/patients/:hospital_id", (req, res) => {
  const hospital_id = req.params.hospital_id;

  db.query(
    "SELECT * FROM patients WHERE hospital_id=?",
    [hospital_id],
    (err, result) => {
      if (err) res.json({ error: err });
      else res.json(result);
    }
  );
});

module.exports = router;
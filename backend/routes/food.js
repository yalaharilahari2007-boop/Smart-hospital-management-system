const express = require("express");
const router = express.Router();
const db = require("../db");

// ADD FOOD RECOMMENDATION
router.post("/food", (req, res) => {
  const { patient_id, food_type, description, hospital_id } = req.body;

  db.query(
    "INSERT INTO food_recommendations (patient_id, food_type, description, hospital_id) VALUES (?, ?, ?, ?)",
    [patient_id, food_type, description, hospital_id],
    (err) => {
      if (err) res.json({ error: err });
      else res.json({ success: true });
    }
  );
});

// GET FOOD FOR A HOSPITAL
router.get("/food/:hospital_id", (req, res) => {
  const hospital_id = req.params.hospital_id;

  db.query(
    "SELECT * FROM food_recommendations WHERE hospital_id=?",
    [hospital_id],
    (err, result) => {
      if (err) res.json({ error: err });
      else res.json(result);
    }
  );
});

module.exports = router;
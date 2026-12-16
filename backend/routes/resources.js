const express = require("express");
const router = express.Router();
const db = require("../db");

// GET RESOURCES
router.get("/resources/:hospital_id", (req, res) => {
  const hospital_id = req.params.hospital_id;

  db.query(
    "SELECT * FROM resources WHERE hospital_id=?",
    [hospital_id],
    (err, result) => {
      if (err) res.json({ error: err });
      else res.json(result);
    }
  );
});

// UPDATE RESOURCES (without food)
router.post("/resources/update", (req, res) => {
  const { hospital_id, beds, oxygen, blood, medicines } = req.body;

  db.query(
    "UPDATE resources SET beds=?, oxygen=?, blood=?, medicines=? WHERE hospital_id=?",
    [beds, oxygen, blood, medicines, hospital_id],
    (err) => {
      if (err) res.json({ error: err });
      else res.json({ success: true });
    }
  );
});

module.exports = router;
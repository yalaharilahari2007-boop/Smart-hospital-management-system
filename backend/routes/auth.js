const express = require("express");
const router = express.Router();
const db = require("../db");

// LOGIN
router.post("/login", (req, res) => {
  const { email, password, role } = req.body;

  if (role === "superadmin") {
    db.query(
      "SELECT * FROM super_admin WHERE email=? AND password=?",
      [email, password],
      (err, result) => {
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

module.exports = router;
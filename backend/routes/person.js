const express = require("express");
const db = require("../db");
const auth = require("../middleware/auth");

const router = express.Router();

// ➕ Add person
router.post("/add", auth, (req, res) => {
    const { name, birthDate, birthPlace } = req.body;

    const sql = "INSERT INTO person (name, birth_date, birth_place) VALUES (?, ?, ?)";

    db.query(sql, [name, birthDate, birthPlace], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ msg: "Inserted successfully" });
    });
});

// 📌 Get birthdate by name
router.get("/birthdate", auth, (req, res) => {
    const sql = "SELECT birth_date FROM person WHERE name = ?";

    db.query(sql, [req.query.name], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

// 📌 Get birthplace by name
router.get("/birthplace", auth, (req, res) => {
    const sql = "SELECT birth_place FROM person WHERE name = ?";

    db.query(sql, [req.query.name], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

// 📌 Get names by filters
router.get("/names", auth, (req, res) => {
    const { place, date, month } = req.query;

    let sql = "SELECT name FROM person WHERE 1=1";
    let params = [];

    if (place) {
        sql += " AND birth_place = ?";
        params.push(place);
    }

    if (date) {
        sql += " AND birth_date = ?";
        params.push(date);
    }

    if (month) {
        sql += " AND MONTH(birth_date) = ?";
        params.push(month);
    }

    db.query(sql, params, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

module.exports = router;
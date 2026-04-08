const express = require("express");
const Person = require("../models/Person");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// ➕ Add Person (optional but good for demo)
router.post("/add", auth, async (req, res) => {
    try {
        const person = new Person(req.body);
        await person.save();
        res.json(person);
    } catch (err) {
        res.status(500).json(err);
    }
});

// 📌 Get Birthdate by Name
router.get("/birthdate", auth, async (req, res) => {
    const data = await Person.find({ name: req.query.name });
    res.json(data);
});

// 📌 Get Birthplace by Name
router.get("/birthplace", auth, async (req, res) => {
    const data = await Person.find({ name: req.query.name });
    res.json(data);
});

// 📌 Get Names by Filters
router.get("/names", auth, async (req, res) => {
    const { place, date, month } = req.query;

    let query = {};

    if (place) query.birthPlace = place;

    if (date) query.birthDate = new Date(date);

    if (month) {
        query.$expr = {
            $eq: [{ $month: "$birthDate" }, parseInt(month)]
        };
    }

    const data = await Person.find(query);
    res.json(data);
});

module.exports = router;
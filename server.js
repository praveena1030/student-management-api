
const express = require("express");
const mysql = require("mysql2");

const app = express();
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "praveena3001@",
    database: "student_db"
});

db.connect((err) => {
    if (err) {
        console.log(err);
        return;
    }
    console.log("MySQL Connected!");
});

// GET - View students
app.get("/students", (req, res) => {
    db.query("SELECT * FROM students", (err, result) => {
        if (err) return res.status(500).send(err.message);
        res.json(result);
    });
});

// POST - Add student
app.post("/students", (req, res) => {
    const { name, email, course } = req.body;

    db.query(
        "INSERT INTO students (name,email,course) VALUES (?,?,?)",
        [name, email, course],
        (err, result) => {
            if (err) return res.status(500).send(err.message);
            res.send("Student Added Successfully");
        }
    );
});

// PUT - Update student
app.put("/students/:id", (req, res) => {
    const { name, email, course } = req.body;

    db.query(
        "UPDATE students SET name=?,email=?,course=? WHERE id=?",
        [name, email, course, req.params.id],
        (err, result) => {
            if (err) return res.status(500).send(err.message);
            if (result.affectedRows === 0)
                return res.status(404).send("Student Not Found");
            res.send("Student Updated Successfully");
        }
    );
});

// DELETE - Delete student
app.delete("/students/:id", (req, res) => {
    db.query(
        "DELETE FROM students WHERE id=?",
        [req.params.id],
        (err, result) => {
            if (err) return res.status(500).send(err.message);
            if (result.affectedRows === 0)
                return res.status(404).send("Student Not Found");
            res.send("Student Deleted Successfully");
        }
    );
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});

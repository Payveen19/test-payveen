
const express = require('express');
const app = express();

const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '0000',
    database: 'attendance'
});

connection.connect((err) => {
    console.log('Connected to DB');
});

app.get('/', (req, res) => {
    res.send('Hello CAPA Students!');
});

app.get('/students', (req, res) => {
    connection.query('SELECT id, name FROM students', (err, results) => {
        if (err) {
            console.error('Error:', err);
            res.status(500).send('Error in DATABASE');
        } else {
            res.json(results);
        }
    });
});

app.get('/students/:id', (req, res) => {
    const studentId = req.params.id;
    connection.query(
        'SELECT id, name FROM students WHERE id = ?',
        [studentId],
        (err, results) => {
            if (err) {
                console.error('Error:', err);
                res.status(500).send('Error in DATABASE');
            } else {
                if (results.length > 0) {
                    res.json(results[0]);
                } else {
                    res.status(404).send('Student not found');
                }
            }
    });
});
app.patch('/students/:id', express.json(), (req, res) => {
    const studentId = req.params.id;
    const { course_id } = req.body;

    connection.query(
        'UPDATE students SET course_id = ? WHERE id = ?',
        [course_id, studentId],
        (err, results) => {
            if (err) {
                console.error('Error:', err);
                res.status(500).send('Error in DATABASE');
            } else {
                if (results.affectedRows === 0) {
                    res.status(404).send('Student not found');
                } else {
                    res.json({ id: studentId, course_id });
                }
            }
        }
    );
});
const express = require ('express')
const express = require ('express');
const app = epress ();
 app.delete('/students/:id') , (req, res) => {
    const id = pareseInt(req. parms.id);
    students= students. filter (student => student.id !== id);
    res.json ({
        message: "student deleted successfully",
        students
    });
 }
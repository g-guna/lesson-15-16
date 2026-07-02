const express = require('express');
const mysql = require('mysql2');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'RP738964$',
    database: 'c237_studentlistapp'
});

connection.connect((err) => {
    if (err) {
        console.error('Error connecting:', err);
        return;
    }
    console.log('Connected to MySQL');
});

// Show all students
app.get('/', (req, res) => {
    const sql = 'SELECT * FROM student';

    connection.query(sql, (error, results) => {
        if (error) {
            res.send('Error retrieving students');
        } else {
            res.render('index', { students: results });
        }
    });
});

// Show one student
app.get('/student/:id', (req, res) => {
    const studentId = req.params.id;

    const sql = 'SELECT * FROM student WHERE studentid = ?';

    connection.query(sql, [studentId], (error, results) => {
        if (error) {
            res.send('Error retrieving student');
        } else {
            res.render('student', { student: results[0] });
        }
    });
});

// Show add form
app.get('/addStudent', (req, res) => {
    res.render('addStudent');
});

// Add student
app.post('/addStudent', (req, res) => {
    const { name, dob, contact, image } = req.body;

    const sql = 'INSERT INTO student (name, dob, contact, image) VALUES (?, ?, ?, ?)';

    connection.query(sql, [name, dob, contact, image], (error, results) => {
        if (error) {
            res.send('Error adding student');
        } else {
            res.redirect('/');
        }
    });
});

// Start server
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
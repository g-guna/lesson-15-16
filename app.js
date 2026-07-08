const express = require('express');
const mysql = require('mysql2');
const app = express();

app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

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

// Home Page
app.get('/', (req, res) => {

    connection.query('SELECT * FROM student', (error, results) => {

        if (error) {
            res.send('Error retrieving students');
        } else {
            res.render('index', { students: results });
        }

    });

});

// Student Details
app.get('/student/:id', (req, res) => {

    const id = req.params.id;

    connection.query(
        'SELECT * FROM student WHERE studentid = ?',
        [id],
        (error, results) => {

            if (error) {
                res.send('Error retrieving student');
            } else {
                res.render('student', { student: results[0] });
            }

        }
    );

});

// Add Student Page
app.get('/addStudent', (req, res) => {
    res.render('addStudent');
});

// Add Student
app.post('/addStudent', (req, res) => {

    const { name, dob, contact, image } = req.body;

    connection.query(
        'INSERT INTO student (name,dob,contact,image) VALUES (?,?,?,?)',
        [name, dob, contact, image],
        (error) => {

            if (error) {
                res.send('Error adding student');
            } else {
                res.redirect('/');
            }

        }
    );

});

// Show Update Form
app.get('/updateStudent/:id', (req, res) => {

    const id = req.params.id;

    connection.query(
        'SELECT * FROM student WHERE studentid = ?',
        [id],
        (error, results) => {

            if (error) {
                res.send('Error retrieving student');
            } else {
                res.render('updateStudent', { student: results[0] });
            }

        }
    );

});

// Update Student
app.post('/updateStudent/:id', (req, res) => {

    const id = req.params.id;

    const { name, dob, contact, image } = req.body;

    connection.query(
        'UPDATE student SET name=?, dob=?, contact=?, image=? WHERE studentid=?',
        [name, dob, contact, image, id],
        (error) => {

            if (error) {
                res.send('Error updating student');
            } else {
                res.redirect('/');
            }

        }
    );

});

// Delete Student
app.get('/deleteStudent/:id', (req, res) => {

    const id = req.params.id;

    connection.query(
        'DELETE FROM student WHERE studentid=?',
        [id],
        (error) => {

            if (error) {
                res.send('Error deleting student');
            } else {
                res.redirect('/');
            }

        }
    );

});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
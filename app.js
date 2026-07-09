const express = require('express');
const mysql = require('mysql2');
const multer = require('multer');

const app = express();

app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// =========================
// Multer Configuration
// =========================
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/images');
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname);
    }
});

const upload = multer({
    storage: storage
});

// =========================
// MySQL Connection
// =========================
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'RP738964$',
    database: 'c237_studentlistapp'
});

connection.connect((err) => {
    if (err) {
        console.error(err);
        return;
    }

    console.log('Connected to MySQL');
});

// =========================
// Home Page
// =========================
app.get('/', (req, res) => {

    const sql = 'SELECT * FROM student';

    connection.query(sql, (error, results) => {

        if (error) {
            console.log(error);
            res.send('Error retrieving students');
        } else {
            res.render('index', {
                students: results
            });
        }

    });

});

// =========================
// Student Details
// =========================
app.get('/student/:id', (req, res) => {

    const id = req.params.id;

    const sql = 'SELECT * FROM student WHERE studentid = ?';

    connection.query(sql, [id], (error, results) => {

        if (error) {
            console.log(error);
            res.send('Error retrieving student');
        } else {
            res.render('student', {
                student: results[0]
            });
        }

    });

});

// =========================
// Show Add Student Page
// =========================
app.get('/addStudent', (req, res) => {

    res.render('addStudent');

});

// =========================
// Add Student
// =========================
app.post('/addStudent', upload.single('image'), (req, res) => {

    const { name, dob, contact } = req.body;

    let image = null;

    if (req.file) {
        image = req.file.filename;
    }

    const sql = `
        INSERT INTO student
        (name,dob,contact,image)
        VALUES (?,?,?,?)
    `;

    connection.query(
        sql,
        [name, dob, contact, image],
        (error) => {

            if (error) {
                console.log(error);
                res.send('Error adding student');
            } else {
                res.redirect('/');
            }

        }
    );

});

// =========================
// Show Update Page
// =========================
app.get('/updateStudent/:id', (req, res) => {

    const id = req.params.id;

    const sql = 'SELECT * FROM student WHERE studentid = ?';

    connection.query(sql, [id], (error, results) => {

        if (error) {
            console.log(error);
            res.send('Error retrieving student');
        } else {
            res.render('updateStudent', {
                student: results[0]
            });
        }

    });

});

// =========================
// Update Student
// =========================
app.post('/updateStudent/:id', upload.single('image'), (req, res) => {

    const id = req.params.id;

    const { name, dob, contact, currentImage } = req.body;

    let image = currentImage;

    if (req.file) {
        image = req.file.filename;
    }

    const sql = `
        UPDATE student
        SET
            name = ?,
            dob = ?,
            contact = ?,
            image = ?
        WHERE studentid = ?
    `;

    connection.query(
        sql,
        [name, dob, contact, image, id],
        (error) => {

            if (error) {
                console.log(error);
                res.send('Error updating student');
            } else {
                res.redirect('/');
            }

        }
    );

});

// =========================
// Delete Student
// =========================
app.get('/deleteStudent/:id', (req, res) => {

    const id = req.params.id;

    const sql = 'DELETE FROM student WHERE studentid = ?';

    connection.query(sql, [id], (error) => {

        if (error) {
            console.log(error);
            res.send('Error deleting student');
        } else {
            res.redirect('/');
        }

    });

});

// =========================
// Start Server
// =========================
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
const express = require('express');
const multer = require('multer');
const db = require('./db');
const path = require('path');
const fs = require('fs');

const app = express();

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
    console.log('Created uploads directory');
}

app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadsDir),
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + path.extname(file.originalname);
        cb(null, uniqueSuffix);
    }
});

const upload = multer({ storage });

app.use(express.json());

// Create User / Movie
app.post('/api/users', upload.single('profile_picture'), (req, res) => {
    const { name, email, phone, director, year } = req.body;
    // Support both user fields (email, phone) and movie fields (director, year)
    const emailOrDirector = email || director || '';
    const phoneOrYear = phone || year || '';
    const profile_picture = req.file ? req.file.filename : '';

    const query = 'INSERT INTO users (name, email, phone, profile_picture) VALUES (?, ?, ?, ?)';
    db.query(query, [name, emailOrDirector, phoneOrYear, profile_picture], (err) => {
        if (err) return res.status(500).send(err);
        res.sendStatus(200);
    });
});

// Get All Users
app.get('/api/users', (req, res) => {
    db.query('SELECT * FROM users', (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

// Delete User
app.delete('/api/users/:id', (req, res) => {
    const userId = req.params.id;

    db.query('SELECT profile_picture FROM users WHERE id = ?', [userId], (err, result) => {
        if (err) return res.status(500).send(err);

        const filename = result[0]?.profile_picture;

        if (filename) {
            fs.unlink(path.join(uploadsDir, filename), err => {
                if (err) console.error('Failed to delete image:', err);
            });
        }

        db.query('DELETE FROM users WHERE id = ?', [userId], (err) => {
            if (err) return res.status(500).send(err);
            res.sendStatus(200);
        });
    });
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));

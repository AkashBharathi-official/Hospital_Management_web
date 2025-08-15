const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// 🔌 MySQL Connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'bharathi@2004',
  database: 'hospital_db'
});

db.connect((err) => {
  if (err) {
    console.error('❌ DB connection error:', err);
  } else {
    console.log('✅ Connected to MySQL DB!');
  }
});

// 🚀 Signup API
app.post('/api/signup', (req, res) => {
  const { name, email, password, age, address, phone } = req.body;
  console.log('📥 Signup Data:', req.body);

  if (!name || !email || !password || !age || !address || !phone) {
    return res.status(400).send({ status: 'error', message: 'Please fill all the fields' });
  }

  const checkSql = 'SELECT * FROM users WHERE email = ?';
  db.query(checkSql, [email], (err, result) => {
    if (err) return res.status(500).send({ status: 'error', message: 'Database error' });
    if (result.length > 0) return res.status(409).send({ status: 'exists', message: 'Email already registered' });

    const insertSql = 'INSERT INTO users (name, email, password, age, address, phone) VALUES (?, ?, ?, ?, ?, ?)';
    db.query(insertSql, [name, email, password, age, address, phone], (err) => {
  if (err) {
    console.error('❌ INSERT ERROR:', err); // 🔥 Show DB error
    return res.status(500).send({ status: 'error', message: 'Insert failed' });
  };
      res.send({ status: 'success' });
    });
  });
});

// 🔐 Login API
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  const sql = 'SELECT * FROM users WHERE email = ?';
  db.query(sql, [email], (err, result) => {
    if (err) return res.status(500).send({ status: 'error', message: 'Database error' });
    if (result.length === 0) return res.send({ status: 'fail', message: 'User not found' });

    const user = result[0];
    if (user.password !== password) {
      return res.send({ status: 'fail', message: 'Incorrect password' });
    }

    return res.send({
      status: 'success',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        age: user.age,
        address: user.address
      }
    });
  });
});

// 📝 Update Profile API
app.put('/api/update-profile/:id', (req, res) => {
  const userId = req.params.id;
  const { name, phone, age, address } = req.body;

  const sql = 'UPDATE users SET name = ?, phone = ?, age = ?, address = ? WHERE id = ?';
  db.query(sql, [name, phone, age, address, userId], (err) => {
    if (err) {
      console.error('❌ Update Error:', err);
      return res.status(500).send({ status: 'error', message: 'Failed to update profile' });
    }
    res.send({ status: 'success', message: 'Profile updated' });
  });
});

// 👨‍⚕️ Get All Doctors
app.get('/api/doctors', (req, res) => {
  const sql = 'SELECT * FROM doctors';
  db.query(sql, (err, result) => {
    if (err) return res.status(500).send({ status: 'error', message: 'Failed to fetch doctors' });
    res.send({ status: 'success', doctors: result });
  });
});

// 📅 Get Available Slots
app.get('/api/slots', (req, res) => {
  const { doctorId, date } = req.query;

  const allSlots = [
    '09:00', '09:30', '10:00', '10:30',
    '11:00', '11:30', '12:00', '12:30',
    '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30'
  ];

  const sql = `
    SELECT appointment_time FROM appointments 
    WHERE doctor_id = ? AND appointment_date = ?
  `;
  db.query(sql, [doctorId, date], (err, result) => {
    if (err) return res.status(500).send({ status: 'error', message: 'Slot fetch error' });

    const bookedSlots = result.map(row => row.appointment_time.slice(0, 5));
    const available = allSlots.filter(slot => !bookedSlots.includes(slot));

    res.send({ status: 'success', slots: available });
  });
});

// 📌 Book Appointment
app.post('/api/book', (req, res) => {
  const { userId, doctorId, appointment_date, appointment_time } = req.body;

  if (!userId || !doctorId || !appointment_date || !appointment_time) {
    return res.status(400).send({ status: 'error', message: 'Please provide all appointment details' });
  }

  const sql = `
    INSERT INTO appointments (user_id, doctor_id, appointment_date, appointment_time)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [userId, doctorId, appointment_date, appointment_time], (err) => {
    if (err) {
      console.error('❌ INSERT ERROR:', err);
      return res.status(500).send({ status: 'error', message: 'Booking failed' });
    }

    res.send({ status: 'success', message: 'Appointment booked successfully!' });
  });
});

// ✅ Start Server
app.listen(3000, () => {
  console.log('🚀 Server running at http://localhost:3000');
});

// 📄 Get User's Appointments
app.get('/api/appointments/:userId', (req, res) => {
  const userId = req.params.userId;

  const sql = `
    SELECT a.*, d.name AS doctor_name, d.specialization 
    FROM appointments a
    JOIN doctors d ON a.doctor_id = d.id
    WHERE a.user_id = ?
    ORDER BY a.appointment_date DESC, a.appointment_time DESC
  `;

  db.query(sql, [userId], (err, result) => {
    if (err) {
      console.error('❌ Appointment fetch error:', err);
      return res.status(500).send({ status: 'error', message: 'Failed to fetch appointments' });
    }

    res.send({ status: 'success', appointments: result });
  });
});

// Cancel an appointment
app.delete('/api/appointments/:id', (req, res) => {
  const appointmentId = req.params.id;

  const query = 'DELETE FROM appointments WHERE id = ?';

  db.query(query, [appointmentId], (err, result) => {
    if (err) {
      console.error('Error deleting appointment:', err);
      return res.status(500).json({ status: 'error', message: 'Database error' });
    }

    if (result.affectedRows > 0) {
      res.json({ status: 'success', message: 'Appointment cancelled' });
    } else {
      res.status(404).json({ status: 'error', message: 'Appointment not found' });
    }
  });
});
// 📄 src/components/Appointments.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/Appointments.css';

function Appointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser?.id) {
      axios
        .get(`http://localhost:3000/api/appointments/${storedUser.id}`)
        .then((res) => {
          if (res.data.status === 'success') {
            setAppointments(res.data.appointments);
          }
        })
        .catch((err) => {
          console.error('❌ Failed to load appointments', err);
        });
    }
  }, []);

  return (
    <div className="appointments-container">
      <h2>📅 Your Appointments</h2>
      {appointments.length === 0 ? (
        <p>No appointments found.</p>
      ) : (
        <ul>
          {appointments.map((app, index) => (
            <li key={index}>
              <strong>🩺 Dr. {app.doctor_name}</strong> ({app.specialization})<br />
              📆 {app.appointment_date} ⏰ {app.appointment_time}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Appointments;
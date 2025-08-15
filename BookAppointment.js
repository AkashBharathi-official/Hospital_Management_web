import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import '../styles/BookAppointment.css';

function BookAppointment() {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [date, setDate] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedTime, setSelectedTime] = useState('');
  const [message, setMessage] = useState('');
  const [appointments, setAppointments] = useState([]);

  const user = JSON.parse(localStorage.getItem('user'));

  // Load doctors
  useEffect(() => {
    axios.get('http://localhost:3000/api/doctors')
      .then(res => {
        if (res.data.status === 'success') {
          setDoctors(res.data.doctors);
        }
      });
  }, []);

  // Load available slots for doctor + date
  useEffect(() => {
    if (selectedDoctor && date) {
      axios.get(`http://localhost:3000/api/slots?doctorId=${selectedDoctor}&date=${date}`)
        .then(res => {
          if (res.data.status === 'success') {
            const currentDate = new Date();
            const selectedDate = new Date(date);
            let filteredSlots = res.data.slots;

            if (selectedDate.toDateString() === currentDate.toDateString()) {
              const currentHour = currentDate.getHours();
              const currentMinute = currentDate.getMinutes();

              filteredSlots = filteredSlots.filter(slot => {
                const [hour, minute] = slot.split(':').map(Number);
                return hour > currentHour || (hour === currentHour && minute > currentMinute);
              });
            }

            setAvailableSlots(filteredSlots);
          }
        });
    }
  }, [selectedDoctor, date]);

  // Fetch appointments
  const fetchAppointments = useCallback(() => {
    if (user?.id) {
      axios.get(`http://localhost:3000/api/appointments/${user.id}`)
        .then(res => {
          if (res.data.status === 'success') {
            setAppointments(res.data.appointments);
          }
        });
    }
  }, [user]);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  // Handle booking
  const handleBooking = () => {
    if (!selectedDoctor || !date || !selectedTime) {
      setMessage('❌ Please fill all fields.');
      return;
    }

    axios.post('http://localhost:3000/api/book', {
      userId: user.id,
      doctorId: selectedDoctor,
      appointment_date: date,
      appointment_time: selectedTime
    }).then(res => {
      if (res.data.status === 'success') {
        setMessage('✅ Appointment booked!');
        setSelectedDoctor('');
        setDate('');
        setAvailableSlots([]);
        setSelectedTime('');
        fetchAppointments();
      } else {
        setMessage('❌ Booking failed. Try again.');
      }
    }).catch(() => {
      setMessage('❌ Server error.');
    });
  };

  // Handle cancel
  const handleCancel = (id) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      axios.delete(`http://localhost:3000/api/appointments/${id}`)
        .then(res => {
          if (res.data.status === 'success') {
            setMessage('❌ Appointment cancelled.');
            fetchAppointments();
          } else {
            setMessage('❌ Cancel failed.');
          }
        }).catch(() => {
          setMessage('❌ Server error while cancelling.');
        });
    }
  };

  return (
    <div className="appointment-container">
      <h2>Book Appointment</h2>

      <select onChange={(e) => setSelectedDoctor(e.target.value)} value={selectedDoctor}>
        <option value="">Select Doctor</option>
        {doctors.map(doc => (
          <option key={doc.id} value={doc.id}>
            {doc.name} - {doc.specialization}
          </option>
        ))}
      </select>

      <input
  type="date"
  value={date}
  onChange={(e) => setDate(e.target.value)}
  min={new Date().toISOString().split('T')[0]}
/>

      {availableSlots.length > 0 && (
        <select onChange={(e) => setSelectedTime(e.target.value)} value={selectedTime}>
          <option value="">Select Time Slot</option>
          {availableSlots.map(slot => (
            <option key={slot} value={slot}>{slot}</option>
          ))}
        </select>
      )}

      <button onClick={handleBooking}>Book</button>

      {message && <p>{message}</p>}

      <h3>Your Appointments</h3>
      {appointments.length === 0 ? (
        <p>No appointments found.</p>
      ) : (
        <table className="appointments-table">
          <thead>
            <tr>
              <th>Doctor</th>
              <th>Specialization</th>
              <th>Date</th>
              <th>Time</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appt) => (
              <tr key={appt.id}>
                <td>{appt.doctor_name}</td>
                <td>{appt.specialization}</td>
                <td>{appt.appointment_date.slice(0, 10)}</td>
                <td>{appt.appointment_time}</td>
                <td>
                  <button
                    onClick={() => handleCancel(appt.id)}
                    style={{
                      backgroundColor: 'red',
                      color: 'white',
                      border: 'none',
                      padding: '5px 10px',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default BookAppointment;
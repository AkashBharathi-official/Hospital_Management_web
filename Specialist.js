import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/Specialist.css';

function Specialist() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/api/doctors') // ✅ Fixed URL
      .then(res => {
        if (res.data.status === 'success') {
          setDoctors(res.data.doctors);
        }
      })
      .catch(err => {
        console.error('Error fetching doctors:', err);
      });
  }, []);

  return (
  <div className="specialist-container">
    <h2>Our Specialists</h2>
    <table className="specialist-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Specialization</th>
          <th>Experience (Years)</th>
        </tr>
      </thead>
      <tbody>
        {doctors.map(doc => (
          <tr key={doc.id}>
            <td>{doc.name}</td>
            <td>{doc.specialization}</td>
            <td>{doc.experience}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
}

export default Specialist;
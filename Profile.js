import React, { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import ReactToPrint from 'react-to-print';
import Invoice from '../components/Invoice';

function ProfilePage() {
  const [profile, setProfile] = useState({
    name: '',
    age: '',
    doctor: '',
    issue: '',
    treatment: '',
    medicines: '',
    room_type: '',
    total_bill: '',
    pending_amount: '',
    insurance_status: ''
  });

  const componentRef = useRef();
  const userId = 1;

  useEffect(() => {
    axios.get(`http://localhost:5000/api/profile/${userId}`)
      .then(res => setProfile(res.data))
      .catch(err => console.error('Error fetching profile:', err));
  }, []);

  const handleChange = (e) => {
    setProfile(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = () => {
    axios.post('http://localhost:5000/api/profile', profile)
      .then(() => alert('Profile saved!'))
      .catch(() => alert('Failed to save profile.'));
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '600px', margin: 'auto' }}>
      <h2>Patient Profile</h2>

      {[
        { label: 'Name', type: 'input', name: 'name' },
        { label: 'Age', type: 'input', name: 'age' },
        { label: 'Doctor', type: 'input', name: 'doctor' },
        { label: 'Issue', type: 'textarea', name: 'issue' },
        { label: 'Treatment', type: 'textarea', name: 'treatment' },
        { label: 'Medicines', type: 'textarea', name: 'medicines' },
        { label: 'Room Type', type: 'input', name: 'room_type' },
        { label: 'Total Bill', type: 'input', name: 'total_bill' },
        { label: 'Pending Amount', type: 'input', name: 'pending_amount' },
        { label: 'Insurance Status', type: 'input', name: 'insurance_status' },
      ].map(({ label, type, name }) => (
        <div key={name} style={{ marginBottom: '1rem' }}>
          <label>
            {label}:<br />
            {type === 'textarea' ? (
              <textarea name={name} value={profile[name]} onChange={handleChange} />
            ) : (
              <input name={name} value={profile[name]} onChange={handleChange} />
            )}
          </label>
        </div>
      ))}

      <div>
        <button onClick={handleSave}>Save Profile</button>

        <ReactToPrint
          trigger={() => (
            <button style={{ marginLeft: '1rem' }}>
              Generate Invoice (PDF)
            </button>
          )}
          content={() => componentRef.current}
          documentTitle={`Invoice_${profile.name}`}
        />
      </div>

      {/* Hidden Invoice Component for printing */}
      <div style={{ display: 'none' }}>
        <Invoice ref={componentRef} profile={profile} />
      </div>
    </div>
  );
}

export default ProfilePage;
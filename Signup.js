

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import '../styles/Signup.css';

function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    age: '',
    address: ''
  });

  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false); // 👁️ toggle state

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSignup = async () => {
    const { name, email, password, phone, age, address } = formData;
    if (!name || !email || !password || !phone || !age || !address) {
      setError('❌ Please fill all the fields.');
      return;
    }

    try {
      const res = await axios.post('http://localhost:3000/api/signup', formData);
      if (res.data.status === 'success') {
        localStorage.setItem('user', JSON.stringify(formData));
        alert('✅ Registered successfully!');
        navigate('/home');
      }
    } catch (err) {
      if (err.response) {
        if (err.response.status === 409) {
          setError('❌ Email already registered.');
        } else if (err.response.status === 400) {
          setError('❌ Please fill all the fields.');
        } else {
          setError('❌ Server error. Try again.');
        }
      } else {
        setError('❌ Could not connect to server.');
      }
    }
  };

  return (
    <div className="signup-container">
      <h2>Register</h2>
      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="email" placeholder="Email" type="email" onChange={handleChange} />

      {/* 👁️ Password with Eye Toggle */}
      <div className="password-field">
        <input
          name="password"
          placeholder="Password"
          type={showPassword ? 'text' : 'password'}
          onChange={handleChange}
          value={formData.password}
        />
        <span className="toggle-eye" onClick={() => setShowPassword(prev => !prev)}>
          {showPassword ? '🙈' : '👁️'}
        </span>
      </div>

      <input name="phone" placeholder="Phone" onChange={handleChange} />
    
      <input name="age" placeholder="Age" type="number" onChange={handleChange} />
      <input name="address" placeholder="Address" onChange={handleChange} />

      <button onClick={handleSignup}>Register</button>
      {error && <p>{error}</p>}
      <Link to="/">Already have an account? Login</Link>
    </div>
  );
}

export default Signup;
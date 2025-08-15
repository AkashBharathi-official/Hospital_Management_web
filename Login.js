import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import '../styles/Login.css';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    try {
      const res = await axios.post('http://localhost:3000/api/login', { email, password });

      if (res.data.status === 'success') {
        localStorage.setItem('user', JSON.stringify(res.data.user));
        navigate('/home');
      } else if (res.data.status === 'fail') {
        setError('❌ Incorrect email or password.');
      } else {
        setError(res.data.message || '❌ Login failed. Try again.');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('❌ Server error during login.');
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <div className="password-field">
        <input
          type={showPassword ? 'text' : 'password'}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <span onClick={() => setShowPassword(!showPassword)} className="toggle-eye">
          {showPassword ? '🙈' : '👁️'}
        </span>
      </div>

      <button onClick={handleLogin}>Login</button>
      {error && <p className="error-msg">{error}</p>}
      <Link to="/signup">First time here? Register</Link>
    </div>
  );
}

export default Login;
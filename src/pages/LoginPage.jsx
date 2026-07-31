import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser, signupUser } from '../services/api';

function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const result = await loginUser(username, password);

    if (result.success) {
      localStorage.setItem('isLoggedIn', 'true');
      if (rememberMe) {
        localStorage.setItem('rememberMe', 'true');
      }
      navigate('/dashboard');
    } else {
      setError(result.message || 'Invalid credentials');
    }
  };

  const handleSignUpSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    const result = await signupUser({
      username,
      email,
      phone,
      password,
    });

    if (result.success) {
      setSuccess('Account created successfully! Redirecting to login...');
      setTimeout(() => {
        setIsSignUp(false);
        setUsername('');
        setEmail('');
        setPhone('');
        setPassword('');
        setConfirmPassword('');
        setSuccess('');
      }, 2000);
    } else {
      setError(result.message || 'Signup failed');
    }
  };

  return (
    <div className="login-container">
      {/* Left Side - Marketing */}
      <div className="login-marketing">
        <div className="marketing-content">
          <div className="badge">🏥 Healthcare Excellence</div>
          <h1 className="marketing-title">One platform for all your hospital needs</h1>
          <p className="marketing-description">
            Manage patients, doctors, appointments, and reports in one unified system. Built for healthcare professionals who demand efficiency and reliability.
          </p>
          
          <div className="feature-card">
            <div className="feature-icon">🏢</div>
            <div className="feature-text">
              <h3>Complete Management</h3>
              <p>Patients, Doctors, Appointments & Reports</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login/Signup Form */}
      <div className="login-form-container">
        <div className="login-form-wrapper">
          <div className="form-header">
            <h2 className="form-logo-title">🏥 CityCare Hospital</h2>
            {!isSignUp ? (
              <>
                <h3 className="form-welcome">Welcome back</h3>
                <p className="form-subtitle">Sign in to your admin account</p>
              </>
            ) : (
              <>
                <h3 className="form-welcome">Create Account</h3>
                <p className="form-subtitle">Join our healthcare network</p>
              </>
            )}
          </div>

          {!isSignUp ? (
            <form onSubmit={handleLoginSubmit} className="login-form">
              <div className="form-group">
                <label>Email or Username</label>
                <div className="input-wrapper">
                  <span className="input-icon">✉️</span>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your username or email"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Password</label>
                <div className="input-wrapper">
                  <span className="input-icon">🔒</span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? '👁️' : '👁️‍🗨️'}
                  </button>
                </div>
              </div>

              <div className="form-options">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span>Remember me</span>
                </label>
                <a href="#" className="forgot-password">Forgot password?</a>
              </div>

              {error && <div className="error">{error}</div>}

              <button className="btn btn-primary btn-block" type="submit">
                Sign in
              </button>

              <div className="signup-link">
                <span>Don't have an account? </span>
                <button type="button" onClick={() => setIsSignUp(true)} className="link-btn">
                  Sign up here
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSignUpSubmit} className="login-form">
              <div className="form-group">
                <label>Username</label>
                <div className="input-wrapper">
                  <span className="input-icon">👤</span>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Choose a username"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <div className="input-wrapper">
                  <span className="input-icon">✉️</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <div className="input-wrapper">
                  <span className="input-icon">📱</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Password</label>
                <div className="input-wrapper">
                  <span className="input-icon">🔒</span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    required
                    minLength="6"
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? '👁️' : '👁️‍🗨️'}
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label>Confirm Password</label>
                <div className="input-wrapper">
                  <span className="input-icon">🔒</span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat your password"
                    required
                    minLength="6"
                  />
                </div>
              </div>

              {error && <div className="error">{error}</div>}
              {success && <div className="success">{success}</div>}

              <button className="btn btn-primary btn-block" type="submit">
                Create Account
              </button>

              <div className="signup-link">
                <span>Already have an account? </span>
                <button type="button" onClick={() => setIsSignUp(false)} className="link-btn">
                  Sign in here
                </button>
              </div>
            </form>
          )}

          <p className="demo-creds">
            Demo: <strong>admin</strong> / <strong>admin123</strong>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;

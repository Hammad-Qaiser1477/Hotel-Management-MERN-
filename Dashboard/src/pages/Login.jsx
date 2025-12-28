import { useState, useEffect } from 'react'; // useEffect import kiya
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // --- FIX 1: Agar pehle se Login hai, to Login page mat dikhao ---
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      // replace: true ka matlab hai "Login page ko history se hata do"
      navigate('/dashboard', { replace: true });
    }
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:3001/api/auth/login', {
        email,
        password
      });

      toast.success("Welcome Back!");
      
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data));

      // --- FIX 2: Navigation mein 'replace: true' use karo ---
      // Isse Back button dabane par wapis Login page nahi aayega
      navigate('/dashboard', { replace: true });

    } catch (error) {
      toast.error(error.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h2>Grand Hotel</h2>
          <p>Admin Management System</p>
        </div>
        
        <form onSubmit={handleLogin} style={{ marginTop: '30px' }}>
          
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              placeholder="admin@hotel.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? "Logging in..." : "Login to Dashboard"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default Login;
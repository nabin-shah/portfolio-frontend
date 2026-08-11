import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { publicLogin } from '../../services/api';
import { motion } from 'framer-motion';
import { Lock, User, KeyRound, Loader2 } from 'lucide-react';
import './AdminLogin.css';

function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Check if token already exists on mount
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      navigate('/admin/dashboard');
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await publicLogin(username, password);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="admin-login" aria-label="Admin Authentication">
      <div className="admin-login__glow-orb admin-login__glow-orb--blue" aria-hidden="true" />
      <div className="admin-login__glow-orb admin-login__glow-orb--purple" aria-hidden="true" />

      <motion.div
        className="admin-login__container"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="admin-login__header">
          <div className="admin-login__icon-wrap">
            <Lock size={28} strokeWidth={2} />
          </div>
          <h1 className="admin-login__title">Admin Portal</h1>
          <p className="admin-login__subtitle">Secure access restricted to authorized personnel.</p>
        </div>

        <form onSubmit={handleSubmit} className="admin-login__form">
          {error && (
            <motion.div
              className="admin-login__error"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {error}
            </motion.div>
          )}

          <div className="admin-login__input-group">
            <User className="admin-login__input-icon" size={20} />
            <input
              type="text"
              id="username"
              className="admin-login__input"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>

          <div className="admin-login__input-group">
            <KeyRound className="admin-login__input-icon" size={20} />
            <input
              type="password"
              id="password"
              className="admin-login__input"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>

          <button
            type="submit"
            className={`admin-login__btn ${isLoading ? 'admin-login__btn--loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? <Loader2 className="admin-login__spinner" size={20} /> : 'Authenticate'}
          </button>
        </form>
      </motion.div>
    </section>
  );
}

export default AdminLogin;

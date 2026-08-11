import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Inbox, Camera } from 'lucide-react';
import AdminMessagesTab from './AdminMessagesTab';
import AdminPhotographyTab from './AdminPhotographyTab';
import './AdminDashboard.css';

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('messages');
  const navigate = useNavigate();

  useEffect(() => {
    // Check token on mount
    const token = localStorage.getItem('authToken');
    if (!token) {
      navigate('/admin');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    navigate('/admin');
  };

  return (
    <section className="admin-dash" aria-label="Admin Dashboard">
      {/* Glow Orbs for ambient lighting */}
      <div className="admin-dash__glow-orb admin-dash__glow-orb--blue" aria-hidden="true" />
      <div className="admin-dash__glow-orb admin-dash__glow-orb--purple" aria-hidden="true" />

      <div className="admin-dash__container">
        {/* Header */}
        <header className="admin-dash__header">
          <div className="admin-dash__header-left">
            <div className="admin-dash__icon-wrap">
              {activeTab === 'messages' ? <Inbox size={24} strokeWidth={2} /> : <Camera size={24} strokeWidth={2} />}
            </div>
            <div>
              <h1 className="admin-dash__title">Dashboard</h1>
              <p className="admin-dash__subtitle">
                {activeTab === 'messages' ? 'Incoming contact messages' : 'Photography portfolio management'}
              </p>
            </div>
          </div>
          
          <button onClick={handleLogout} className="admin-dash__logout-btn" aria-label="Log out">
            <LogOut size={18} strokeWidth={2.5} />
            <span>Logout</span>
          </button>
        </header>

        {/* Tab Switcher */}
        <div className="admin-dash__tabs">
          <button 
            className={`admin-dash__tab ${activeTab === 'messages' ? 'active' : ''}`}
            onClick={() => setActiveTab('messages')}
          >
            Messages
          </button>
          <button 
            className={`admin-dash__tab ${activeTab === 'photography' ? 'active' : ''}`}
            onClick={() => setActiveTab('photography')}
          >
            Photography CMS
          </button>
        </div>

        {/* Content Area */}
        <div className="admin-dash__content">
          {activeTab === 'messages' && <AdminMessagesTab />}
          {activeTab === 'photography' && <AdminPhotographyTab />}
        </div>
      </div>
    </section>
  );
}

export default AdminDashboard;

import { useState, useEffect } from 'react';
import { getAdminMessages, deleteAdminMessage } from '../../services/api';
import { motion } from 'framer-motion';
import { Mail, AlertCircle, Loader2, Trash2 } from 'lucide-react';

function AdminMessagesTab() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const data = await getAdminMessages();
        setMessages(data || []);
      } catch (err) {
        setError(err.message || 'Failed to load messages.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchMessages();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this message?")) return;
    
    try {
      await deleteAdminMessage(id);
      setMessages((prev) => prev.filter((msg) => msg.id !== id));
    } catch (err) {
      alert(err.message || 'Failed to delete message.');
    }
  };

  if (isLoading) {
    return (
      <div className="admin-dash__state">
        <Loader2 className="admin-dash__spinner" size={40} />
        <p>Decrypting secure messages...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-dash__state admin-dash__state--error">
        <AlertCircle size={40} />
        <p>{error}</p>
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="admin-dash__state">
        <Mail size={40} className="admin-dash__empty-icon" />
        <p>Inbox is currently empty.</p>
      </div>
    );
  }

  return (
    <div className="admin-dash__table-wrapper">
      <table className="admin-dash__table">
        <thead>
          <tr>
            <th>Sender Name</th>
            <th>Email Address</th>
            <th>Message</th>
            <th>Timestamp</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {messages.map((msg, idx) => (
            <motion.tr 
              key={msg.id || idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <td className="admin-dash__td-name">{msg.senderName}</td>
              <td className="admin-dash__td-email">
                <a href={`mailto:${msg.senderEmail}`}>{msg.senderEmail}</a>
              </td>
              <td className="admin-dash__td-body">{msg.messageBody}</td>
              <td className="admin-dash__td-date">
                {msg.createdAt ? new Date(msg.createdAt).toLocaleString() : 'N/A'}
              </td>
              <td className="admin-dash__td-actions">
                <button 
                  onClick={() => handleDelete(msg.id)}
                  className="admin-dash__delete-btn"
                  aria-label="Delete message"
                >
                  <Trash2 className="w-4 h-4 text-zinc-400 hover:text-red-400 transition-colors" />
                </button>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminMessagesTab;

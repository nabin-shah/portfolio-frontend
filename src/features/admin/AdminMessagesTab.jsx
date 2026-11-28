import { useState, useEffect } from 'react';
import { getAdminMessages, deleteAdminMessage, replyToAdminMessage } from '../../services/api';
import { motion } from 'framer-motion';
import { Mail, AlertCircle, Loader2, Trash2, Reply } from 'lucide-react';

function AdminMessagesTab() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Reply Modal State
  const [replyModalOpen, setReplyModalOpen] = useState(false);
  const [replyingTo, setReplyingTo] = useState(null);
  const [replySubject, setReplySubject] = useState('');
  const [replyBody, setReplyBody] = useState('');
  const [isReplying, setIsReplying] = useState(false);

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

  const openReplyModal = (msg) => {
    setReplyingTo(msg);
    setReplySubject(`Re: Your message`);
    setReplyBody('');
    setReplyModalOpen(true);
  };

  const handleReplySubmit = async (e) => {
    e.preventDefault();
    if (!replySubject.trim() || !replyBody.trim()) return;

    setIsReplying(true);
    try {
      await replyToAdminMessage(replyingTo.id, replySubject, replyBody);
      alert('Reply sent successfully!');
      setReplyModalOpen(false);
    } catch (err) {
      alert(err.message || 'Failed to send reply.');
    } finally {
      setIsReplying(false);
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
    <>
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
                <td className="admin-dash__td-actions" style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                  <button 
                    onClick={() => openReplyModal(msg)}
                    className="admin-dash__reply-btn"
                    aria-label="Reply to message"
                  >
                    <Reply className="w-4 h-4 text-zinc-400 hover:text-blue-400 transition-colors" />
                  </button>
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

      {replyModalOpen && (
        <div className="admin-dash__modal-overlay">
          <motion.div 
            className="admin-dash__modal"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h3>Reply to {replyingTo.senderName}</h3>
            <form onSubmit={handleReplySubmit} className="admin-dash__form">
              <div className="admin-dash__form-group">
                <label>To</label>
                <input type="text" value={replyingTo.senderEmail} disabled />
              </div>
              <div className="admin-dash__form-group">
                <label>Subject</label>
                <input 
                  type="text" 
                  value={replySubject} 
                  onChange={(e) => setReplySubject(e.target.value)} 
                  required 
                />
              </div>
              <div className="admin-dash__form-group">
                <label>Message</label>
                <textarea 
                  value={replyBody} 
                  onChange={(e) => setReplyBody(e.target.value)} 
                  rows={6} 
                  required 
                />
              </div>
              <div className="admin-dash__modal-actions">
                <button type="button" onClick={() => setReplyModalOpen(false)} disabled={isReplying}>
                  Cancel
                </button>
                <button type="submit" disabled={isReplying}>
                  {isReplying ? 'Sending...' : 'Send Reply'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </>
  );
}

export default AdminMessagesTab;

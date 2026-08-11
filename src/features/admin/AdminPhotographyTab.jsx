import { useState, useEffect } from 'react';
import { getPhotos, uploadPhoto, deletePhoto } from '../../services/api';
import { motion } from 'framer-motion';
import { Camera, Trash2, UploadCloud, Loader2, AlertCircle } from 'lucide-react';
import './AdminPhotographyTab.css';

function AdminPhotographyTab() {
  const [photos, setPhotos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Form state
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [cameraSettings, setCameraSettings] = useState('Sony Alpha · f/2.8');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  useEffect(() => {
    fetchPhotos();
  }, []);

  const fetchPhotos = async () => {
    try {
      const data = await getPhotos();
      setPhotos(data || []);
    } catch (err) {
      setError('Failed to load photos.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file || !title) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', title);
    formData.append('cameraSettings', cameraSettings);

    setUploadProgress(0);
    try {
      const newPhoto = await uploadPhoto(formData, (progress) => {
        setUploadProgress(progress);
      });
      // Prepend the new photo to the grid
      setPhotos(prev => [newPhoto, ...prev]);
      // Reset form
      setFile(null);
      setTitle('');
      setCameraSettings('Sony Alpha · f/2.8');
      // Reset file input element manually
      document.getElementById('photo-upload-input').value = '';
    } catch (err) {
      alert(err.message || 'Upload failed.');
      setUploadProgress(0);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this photo permanently?")) return;
    try {
      await deletePhoto(id);
      setPhotos(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      alert(err.message || 'Failed to delete photo.');
    }
  };

  if (isLoading) {
    return (
      <div className="admin-dash__state">
        <Loader2 className="admin-dash__spinner" size={40} />
        <p>Loading photography portfolio...</p>
      </div>
    );
  }

  return (
    <div className="admin-photo">
      {/* Upload Form */}
      <div className="admin-photo__upload-panel">
        <h3 className="admin-photo__section-title">Upload New Photo</h3>
        <form onSubmit={handleUpload} className="admin-photo__form">
          
          <div className="admin-photo__form-row">
            <div className="admin-photo__input-group">
              <label>Photo Title</label>
              <input 
                type="text" 
                value={title} 
                onChange={e => setTitle(e.target.value)} 
                placeholder="e.g. Neon Streets of Tokyo" 
                required 
              />
            </div>
            <div className="admin-photo__input-group">
              <label>Camera Settings</label>
              <input 
                type="text" 
                value={cameraSettings} 
                onChange={e => setCameraSettings(e.target.value)} 
                placeholder="Sony Alpha · f/2.8" 
                required 
              />
            </div>
          </div>

          <div className="admin-photo__file-drop">
            <input 
              id="photo-upload-input"
              type="file" 
              accept="image/*" 
              onChange={handleFileChange} 
              required 
            />
            <div className="admin-photo__file-label">
              <UploadCloud size={24} />
              <span>{file ? file.name : 'Click to select or drag image here'}</span>
            </div>
          </div>

          <button 
            type="submit" 
            className={`admin-photo__submit-btn ${isUploading ? 'loading' : ''}`}
            disabled={isUploading || !file || !title}
          >
            {isUploading ? <Loader2 className="admin-dash__spinner" size={20} /> : 'Upload to Gallery'}
          </button>
          
          {/* Upload Progress Bar */}
          {isUploading && (
            <div className="admin-photo__progress-container">
              <div 
                className="admin-photo__progress-bar" 
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
          )}
        </form>
      </div>

      {/* Management Grid */}
      <h3 className="admin-photo__section-title">Manage Gallery</h3>
      
      {error ? (
        <div className="admin-dash__state admin-dash__state--error">
          <AlertCircle size={40} />
          <p>{error}</p>
        </div>
      ) : photos.length === 0 ? (
        <div className="admin-dash__state">
          <Camera size={40} className="admin-dash__empty-icon" />
          <p>No photos uploaded yet.</p>
        </div>
      ) : (
        <div className="admin-photo__grid">
          {photos.map((photo, idx) => (
            <motion.div 
              key={photo.id}
              className="admin-photo__card"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
            >
              <div className="admin-photo__img-wrapper">
                <img src={photo.imageUrl} alt={photo.title} />
              </div>
              <div className="admin-photo__card-footer">
                <div className="admin-photo__card-meta">
                  <h4>{photo.title}</h4>
                  <span>{photo.cameraSettings}</span>
                </div>
                <button 
                  onClick={() => handleDelete(photo.id)}
                  className="admin-dash__delete-btn"
                  title="Delete Photo"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminPhotographyTab;

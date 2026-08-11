import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, MapPin, Maximize2, Loader2, AlertCircle, Download, X } from 'lucide-react';
import { getPhotos } from '../../services/api';
import './PhotographyPage.css';

/**
 * PhotographyPage — Visual gallery layout.
 *
 * Uses CSS columns (masonry-like) to seamlessly stack images
 * of varying aspect ratios without awkward cropping.
 */

function PhotographyPage() {
  const [photos, setPhotos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        const data = await getPhotos();
        setPhotos(data || []);
      } catch (err) {
        setError('Failed to load gallery.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchPhotos();
  }, []);

  // Force cross-origin download using Blob to prevent browser navigation
  const handleDownload = async (photo, e) => {
    e.stopPropagation();
    try {
      const response = await fetch(photo.imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      // Provide a clean filename
      link.download = `${photo.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Download failed:', err);
      alert('Failed to download image.');
    }
  };

  return (
    <div className="photography page-enter">
      {/* Header */}
      <motion.header
        className="photography__header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="photography__icon-wrap">
          <Camera size={32} strokeWidth={1.5} />
        </div>
        <h1 className="photography__title">Visual Perspective & Composition</h1>
        <p className="photography__subtitle">
          A curated collection of moments captured through a Sony Alpha 7 IV & Sony FE 24-70mm f/2.8 GM lens.
        </p>
      </motion.header>

      {/* Masonry Gallery Grid */}
      {isLoading ? (
        <div className="admin-dash__state" style={{ minHeight: '400px' }}>
          <Loader2 className="admin-dash__spinner" size={40} />
          <p>Loading high-resolution gallery...</p>
        </div>
      ) : error ? (
        <div className="admin-dash__state admin-dash__state--error" style={{ minHeight: '400px' }}>
          <AlertCircle size={40} />
          <p>{error}</p>
        </div>
      ) : photos.length === 0 ? (
        <div className="admin-dash__state" style={{ minHeight: '400px' }}>
          <Camera size={40} className="admin-dash__empty-icon" />
          <p>Gallery is currently empty. Check back soon!</p>
        </div>
      ) : (
        <motion.div
          className="photography__gallery"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {photos.map((photo) => (
            <motion.div
              key={photo.id}
              className="photography__card"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              onClick={() => setSelectedPhoto(photo)}
            >
              <div className="photography__image-wrap">
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  className="photography__image"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="photography__placeholder-fallback" style={{ display: 'none' }}>
                  <Camera size={24} className="photography__placeholder-icon" />
                  <span>Image Unavailable</span>
                </div>
                
                {/* Hover Overlay */}
                <div className="photography__overlay">
                  <div className="photography__meta">
                    <span className="photography__location">
                      <MapPin size={14} />
                      {photo.title}
                    </span>
                    <span className="photography__date">{photo.cameraSettings}</span>
                  </div>
                  <div className="photography__actions">
                    <button 
                      className="photography__action-btn" 
                      onClick={(e) => handleDownload(photo, e)}
                      title="Download full resolution"
                    >
                      <Download size={18} />
                    </button>
                    <button 
                      className="photography__action-btn" 
                      onClick={(e) => { e.stopPropagation(); setSelectedPhoto(photo); }}
                      title="View full screen"
                    >
                      <Maximize2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div 
            className="photography__modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <button className="photography__modal-close" onClick={() => setSelectedPhoto(null)}>
              <X size={28} />
            </button>
            <motion.img 
              src={selectedPhoto.imageUrl} 
              alt={selectedPhoto.title}
              className="photography__modal-img"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()} // Prevent click from closing modal
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default PhotographyPage;

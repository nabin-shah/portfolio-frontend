import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Camera, MapPin, Loader2, AlertCircle, Download, X } from 'lucide-react';
import { getPhotos } from '../../services/api';
import './PhotographyPage.css';

export default function PhotographyPage() {
  const [photos, setPhotos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [downloadError, setDownloadError] = useState('');
  const dialogRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    getPhotos()
      .then((data) => { if (!cancelled) setPhotos(data || []); })
      .catch(() => { if (!cancelled) setError('The gallery couldn’t load. Please try again in a moment.'); })
      .finally(() => { if (!cancelled) setIsLoading(false); });
    return () => { cancelled = true; };
  }, []);

  // Native dialog provides keyboard focus containment, Escape, and focus restoration.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!selectedPhoto) {
      if (dialog.open) dialog.close();
      return;
    }
    dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [selectedPhoto]);

  async function handleDownload(photo) {
    setDownloadError('');
    try {
      const response = await fetch(photo.imageUrl);
      if (!response.ok) throw new Error('Download failed');
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${(photo.title || 'photograph').replace(/[^a-z0-9]/gi, '_').toLowerCase()}.jpg`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setDownloadError('This image couldn’t be downloaded. Please try again.');
    }
  }

  return (
    <section className="photography" aria-labelledby="photography-title">
      <motion.header className="photography__header" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }}>
        <p className="eyebrow">AWAY FROM THE KEYBOARD</p>
        <h1 id="photography-title" className="photography__title">A different kind of focus.</h1>
        <p className="photography__subtitle">A curated collection of moments captured through a Sony Alpha 7 V. A little light, a new perspective, and a reason to slow down.</p>
      </motion.header>
      {downloadError && <p className="photography__download-error" role="alert">{downloadError}</p>}
      {isLoading ? (
        <div className="photography__state" role="status"><Loader2 className="photography__spinner" size={32} /><p>Bringing the gallery into focus…</p></div>
      ) : error ? (
        <div className="photography__state photography__state--error" role="alert"><AlertCircle size={32} /><p>{error}</p></div>
      ) : photos.length === 0 ? (
        <div className="photography__state"><Camera size={36} strokeWidth={1} /><p>New perspectives are on their way.<br />Check back soon for photographs.</p></div>
      ) : (
        <div className="photography__gallery">
          {photos.map((photo) => (
            <article key={photo.id} className="photography__card">
              <div className="photography__image-wrap">
                <button className="photography__image-open" onClick={() => setSelectedPhoto(photo)} aria-label={`View ${photo.title || 'photograph'} full screen`}>
                  <img src={photo.imageUrl} alt={photo.title || 'Photograph by Nabin Shah'} className="photography__image" loading="lazy"
                    onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextElementSibling.style.display = 'flex'; }} />
                  <span className="photography__placeholder-fallback" style={{ display: 'none' }}><Camera size={24} />Image unavailable</span>
                </button>
                <div className="photography__overlay">
                  <div className="photography__meta">
                    <span className="photography__location"><MapPin size={13} />{photo.title}</span>
                    <span className="photography__date">{photo.cameraSettings}</span>
                  </div>
                  <div className="photography__actions">
                    <button className="photography__action-btn" onClick={() => handleDownload(photo)} aria-label={`Download ${photo.title || 'photograph'}`}><Download size={16} /></button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
      <dialog ref={dialogRef} className="photography__modal" aria-label={selectedPhoto?.title || 'Photograph preview'} onClose={() => setSelectedPhoto(null)}
        onClick={(e) => { if (e.target === e.currentTarget) dialogRef.current.close(); }}>
        <button className="photography__modal-close" onClick={() => dialogRef.current.close()} aria-label="Close photograph"><X size={24} /></button>
        {selectedPhoto && <>
          <img src={selectedPhoto.imageUrl} alt={selectedPhoto.title || 'Photograph by Nabin Shah'} className="photography__modal-img" />
          <p className="photography__modal-caption">{selectedPhoto.title}{selectedPhoto.cameraSettings && ` · ${selectedPhoto.cameraSettings}`}</p>
        </>}
      </dialog>
    </section>
  );
}

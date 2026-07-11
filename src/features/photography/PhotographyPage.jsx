import { motion } from 'framer-motion';
import { Camera, MapPin, Maximize2 } from 'lucide-react';
import './PhotographyPage.css';

/**
 * PhotographyPage — Visual gallery layout.
 *
 * Uses CSS columns (masonry-like) to seamlessly stack images
 * of varying aspect ratios without awkward cropping.
 */

// Placeholder array — drop your exported Sony JPGs into src/assets/photos/
// and update these references as needed.
const PHOTOS = [
  { id: 1, src: '/src/assets/photos/photo1.jpg', location: 'Kamp-Lintfort, DE', date: '2025' },
  { id: 2, src: '/src/assets/photos/photo2.jpg', location: 'Düsseldorf, DE', date: '2025' },
  { id: 3, src: '/src/assets/photos/photo3.jpg', location: 'Michigan, USA', date: '2024' },
  { id: 4, src: '/src/assets/photos/photo4.jpg', location: 'Chicago, USA', date: '2024' },
  { id: 5, src: '/src/assets/photos/photo5.jpg', location: 'Amsterdam, NL', date: '2025' },
  { id: 6, src: '/src/assets/photos/photo6.jpg', location: 'Cologne, DE', date: '2026' },
];

function PhotographyPage() {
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
      <motion.div
        className="photography__gallery"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {PHOTOS.map((photo) => (
          <motion.div
            key={photo.id}
            className="photography__card"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <div className="photography__image-wrap">
              {/* Image placeholder with fallback styling until real images exist */}
              <img
                src={photo.src}
                alt={`Captured in ${photo.location}`}
                className="photography__image"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="photography__placeholder-fallback" style={{ display: 'none' }}>
                <Camera size={24} className="photography__placeholder-icon" />
                <span>Placeholder {photo.id}</span>
              </div>
              
              {/* Hover Overlay */}
              <div className="photography__overlay">
                <div className="photography__meta">
                  <span className="photography__location">
                    <MapPin size={14} />
                    {photo.location}
                  </span>
                  <span className="photography__date">{photo.date}</span>
                </div>
                <div className="photography__expand">
                  <Maximize2 size={20} />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default PhotographyPage;

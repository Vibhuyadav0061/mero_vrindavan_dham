import React, { useEffect, useRef } from 'react';
import './PropertyGallery.css';
import markedSiteImage from '../../assets/siteImages/MarkedSite.png';
import SiteRoadView from '../../assets/siteImages/SiteRoadView.png';
import site1 from '../../assets/siteImages/site1.jpeg';
import site2 from '../../assets/siteImages/site2.jpeg';
import site3 from '../../assets/siteImages/site3.jpeg';
import site4 from '../../assets/siteImages/site4.jpeg';
import video from '../../assets/siteImages/siteVideo.mp4';

const PropertyGallery = () => {
  const galleryItems = [
    {
      id: 1,
      title: 'Serene Environment',
      media: markedSiteImage,
      type: 'image',
    },
    {
      id: 2,
      title: 'Modern Infrastructure',
      media: SiteRoadView,
      type: 'image',
    },
    {
      id: 3,
      title: 'Luxurious Living',
      media: site1,
      type: 'image',
    },
    {
      id: 4,
      title: 'Quality Construction',
      media: site2,
      type: 'image',
    },
    {
      id: 5,
      title: 'Spacious Plots',
      media: site3,
      type: 'image',
    },
    {
      id: 6,
      title: 'Green Spaces',
      media: site4,
      type: 'image',
    },
    {
      id: 7,
      title: 'Site Tour',
      media: video,
      type: 'video',
    },
  ];

  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        // Autoplay was prevented.
        console.error("Autoplay was prevented:", error);
      });
    }
  }, []);

  return (
    <section className="gallery-section">
      <div className="gallery-container">
        <div className="gallery-header">
           <div className="process-badge">
            <div className="process-badge-icon"></div>
            Our Gallery
          </div>
          <h2 className="gallery-title">Site Gallery</h2>
          <p className="gallery-description">
            A glimpse into the quality and craftsmanship of our properties.
          </p>
        </div>
        <div className="gallery-grid">
          {galleryItems.map((item) => (
            <div key={item.id} className={`gallery-item ${item.type === 'video' ? 'gallery-item-video' : ''}`}>
              {item.type === 'image' ? (
                <img src={item.media} alt={item.title} className="gallery-media" />
              ) : (
                <video 
                  ref={videoRef}
                  src={item.media} 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  className="gallery-media" 
                />
              )}
              <div className="gallery-item-overlay">
                <h3 className="gallery-item-title">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertyGallery;

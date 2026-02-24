import React from 'react';
import './PropertyGallery.css';

const PropertyGallery = () => {
  const galleryImages = [
    {
      id: 1,
      title: 'Serene Environment',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 2,
      title: 'Modern Infrastructure',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 3,
      title: 'Luxurious Living',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 4,
      title: 'Quality Construction',
      image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    },
    {
        id: 5,
        title: 'Spacious Plots',
        image: 'https://images.unsplash.com/photo-1600298881974-6be191ceeda1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      },
      {
        id: 6,
        title: 'Green Spaces',
        image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      },
  ];

  return (
    <section className="gallery-section">
      <div className="gallery-container">
        <div className="gallery-header">
          <h2 className="gallery-title">Development Gallery</h2>
          <p className="gallery-description">
            A glimpse into the quality and craftsmanship of our properties.
          </p>
        </div>
        <div className="gallery-grid">
          {galleryImages.map((image) => (
            <div key={image.id} className="gallery-item">
              <img src={image.image} alt={image.title} className="gallery-image" />
              <div className="gallery-item-overlay">
                <h3 className="gallery-item-title">{image.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertyGallery;

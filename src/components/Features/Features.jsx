import './Features.css';

const Features = () => {
  const features = [
   
    {
      id: 1,
      number: "01", 
      title: '24/7 Security',
      description: 'Gated community with compound wall, security gate, and round-the-clock surveillance.',
      icon: '🛡️'
    },
    {
      id: 2,
      number: "02",
      title: 'Wide Roads',
      description: 'Modern infrastructure with wide roads, proper drainage, and street lighting.',
      icon: '🛣️'
    },
    {
      id: 3,
      number: "03",
      title: 'Prime Location',
      description: 'Near Jewar Airport with excellent connectivity to business hubs and transport.',
      icon: '📍'
    },
    {
      id: 4,
      number: "04",
      title: 'Modern Amenities',
      description: 'Clubhouse, swimming pool, gymnasium, and landscaped gardens for premium living.',
      icon: '🏢'
    },
    {
      id: 5,
      number: "05",
      title: 'Investment Value',
      description: 'High ROI potential in the rapidly developing NCR region with future growth.',
      icon: '📈'
    }
  ];

  const handleWhatsAppClick = () => {
    const phoneNumber = "+919557153296";
    const message = "Hi! I'm interested in Mero Vrindavan Dham Township features in Vrindavan, Mathura. Can you provide more information?";
    const url = `https://wa.me/${phoneNumber.replace('+', '')}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const scrollToGallery = () => {
    const element = document.getElementById('gallery');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="features" className="features-section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <div className="features-badge">
            TOWNSHIP FEATURES
          </div>
          <h2 className="features-title">
            Modern Infrastructure & Amenities
          </h2>
          <h3 className="features-subtitle">
            for Premium Living
          </h3>
          <p className="features-description">
            Experience world-class facilities designed for modern families seeking comfort and security.
          </p>
        </div>

        {/* Features Grid */}
        <div className="features-grid">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="feature-card"
            >
              {/* Header with Number and Icon */}
              <div className="feature-card-header">
                <div className="feature-number">
                  {feature.number}
                </div>
                <div className="feature-icon">{feature.icon}</div>
              </div>

              {/* Content */}
              <h3 className="feature-title">
                {feature.title}
              </h3>
              <p className="feature-description">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="features-cta">
            <h3 className="features-cta-title">
              Ready to Experience Premium Living?
            </h3>
            <p className="features-cta-description">
              Join hundreds of satisfied families who have made merovrindavandham Township their home.
            </p>
            <div className="features-cta-buttons">
              <button 
                onClick={scrollToGallery}
                className="features-btn-primary"
              >
                View Properties
              </button>
              <button 
                onClick={handleWhatsAppClick}
                className="features-btn-secondary"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
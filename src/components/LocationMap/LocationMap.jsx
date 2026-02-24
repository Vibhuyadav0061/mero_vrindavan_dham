import './LocationMap.css';

const LocationMap = () => {
  const nearbyLandmarks = [
    {
      id: 1,
      name: 'Banke Bihari Temple',
      description: 'Iconic Krishna temple in the heart of Vrindavan',
      icon: 'TEMPLE',
      type: 'Temple',
      features: ['Daily Aarti', 'Historic', 'Pilgrimage'],
      searchHint: 'Vrindavan, Uttar Pradesh'
    },
    {
      id: 2,
      name: 'Prem Mandir',
      description: 'Marble temple with serene gardens and evening lights',
      icon: 'PREM',
      type: 'Temple',
      features: ['Marble Temple', 'Light Shows', 'Gardens'],
      searchHint: 'Vrindavan, Uttar Pradesh'
    },
    {
      id: 3,
      name: 'ISKCON Vrindavan',
      description: 'Sri Krishna-Balaram Mandir & spiritual center',
      icon: 'ISKCON',
      type: 'Spiritual',
      features: ['Kirtan', 'Guest House', 'Community'],
      searchHint: 'Vrindavan, Uttar Pradesh'
    },
    {
      id: 4,
      name: 'Yamuna River Ghats',
      description: 'Riverfront ghats along the sacred Yamuna',
      icon: 'RIVER',
      type: 'Riverfront',
      features: ['Parikrama Route', 'Sunrise Aarti', 'Walkways'],
      searchHint: 'Vrindavan, Uttar Pradesh'
    },
    {
      id: 5,
      name: 'Mathura Junction',
      description: 'Primary rail gateway for Mathura-Vrindavan',
      icon: 'RAIL',
      type: 'Rail',
      features: ['Intercity Trains', 'Regional Access', 'City Center'],
      searchHint: 'Mathura, Uttar Pradesh'
    },
    {
      id: 6,
      name: 'Noida International Airport',
      description: 'International airport hub at Jewar, NCR',
      icon: 'AIRPORT',
      type: 'Airport',
      features: ['NCR Access', 'Future Ready', 'International Hub'],
      searchHint: 'Jewar, Uttar Pradesh'
    }
  ];

  const connectivityStats = [
    { number: '8+', label: 'Sacred Temples' },
    { number: '2+', label: 'Express Links' },
    { number: 'Rail', label: 'Mathura Gateway' },
    { number: 'NCR', label: 'Regional Access' }
  ];

  const handleGetDirections = () => {
    const propertyLocation = "27.633688, 77.737982";
    const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${propertyLocation}`;
    window.open(googleMapsUrl, '_blank');
  };

  const handleLandmarkClick = (landmark) => {
    const searchBase = landmark.searchHint
      ? `${landmark.name} ${landmark.searchHint}`
      : `${landmark.name} Vrindavan, Uttar Pradesh`;
    const searchQuery = encodeURIComponent(searchBase);
    const googleMapsUrl = `https://www.google.com/maps/search/${searchQuery}`;
    window.open(googleMapsUrl, '_blank');
  };

  return (
    <section id="location" className="location-section">
      <div className="location-container">
        {/* Section Header */}
        <div className="location-header">
          <div className="location-badge">
            <div className="location-badge-icon"></div>
            Prime Location
          </div>
          <h2 className="location-title">
            Vrindavan
          </h2>
          <h3 className="location-subtitle">
            Mathura, Uttar Pradesh
          </h3>
          <p className="location-description">
            Mero Vrindavan Dham Township is nestled in the sacred city of Vrindavan,
            close to major temples, the Yamuna riverfront, and the <b>Yamuna Expressway </b>
            for smooth access to Mathura and the wider NCR region.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="location-content-grid">
          {/* Map Section */}
          <div className="location-map-container">
            <div className="location-map-wrapper">
              
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4149.57236761159!2d77.73798153333637!3d27.633688318057057!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39736fcb5e9a2309%3A0x9868374c5faaf3ce!2sVrindavan%2C%20Uttar%20Pradesh!5e1!3m2!1sen!2sin!4v1771921734132!5m2!1sen!2sin"
                className="location-map-iframe"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mero Vrindavan Dham Township Location Map - Vrindavan, Mathura"
              ></iframe>
              <div className="location-map-overlay">
                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                Mero Vrindavan Dham Township
              </div>
            </div>
            <div className="location-map-controls">
              <button
                onClick={handleGetDirections}
                className="location-directions-btn"
              >
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                Get Directions
              </button>
            </div>
          </div>

          {/* Landmarks Section */}
          <div className="location-landmarks">
            <div className="location-landmarks-header">
              <h3 className="location-landmarks-title">
                <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                Nearby Destinations
              </h3>
              <p className="location-landmarks-subtitle">
                Explore nearby temples, riverfront ghats, and key travel gateways
                that keep you connected to both spiritual heritage and modern access.
              </p>
            </div>

            <div className="location-landmarks-grid">
              {nearbyLandmarks.map((landmark) => (
                <div
                  key={landmark.id}
                  className="location-landmark-card"
                  onClick={() => handleLandmarkClick(landmark)}
                >
                  <div className="location-landmark-content">
                    <div className="location-landmark-info">
                      <div className="location-landmark-icon">
                        {landmark.icon}
                      </div>
                      <h4 className="location-landmark-name">{landmark.name}</h4>
                      <p className="location-landmark-description">{landmark.description}</p>
                      <div className="location-landmark-features">
                        {landmark.features.map((feature, index) => (
                          <span key={index} className="location-landmark-feature">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="location-landmark-stats">
                      <div className="location-landmark-type">{landmark.type}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Connectivity Section */}
        <div className="location-connectivity">
          <div className="location-connectivity-content">
            <h3 className="location-connectivity-title">
              <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Seamless Connectivity
            </h3>
            <p className="location-connectivity-description">
              From sacred temple circuits to major road and rail gateways,
              the township is positioned for effortless travel across Mathura
              and onward to NCR.
            </p>
            <div className="location-connectivity-stats">
              {connectivityStats.map((stat, index) => (
                <div key={index} className="location-connectivity-stat">
                  <div className="location-connectivity-stat-number">{stat.number}</div>
                  <div className="location-connectivity-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationMap;
import './Hero.css';
// import heroBgImage from '../../assets/images/Platinumcitybuilding.jpeg';
import heroBgImage from '../../assets/siteImages/premmandir.jpeg';

const Hero = () => {
  const handleWhatsAppClick = () => {
    const phoneNumber = "+919557153296";
    const message = "Hi! I'm interested in Mero Vrindavan Dham Township properties in ,Vrindavan , Mathura. Can you provide more information?";
    const url = `https://wa.me/${phoneNumber.replace('+', '')}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };
  const handleBrochurDownload = () =>{
    const link = document.createElement('a'); 
    link.href = '/Brochure.pdf';
    link.download = "Brochure.pdf";
    document.body.appendChild(link);
    link.click(); 
    document.body.removeChild(link);
  }

  const scrollToGallery = () => {
    const element = document.getElementById('gallery');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="hero-section"
      style={{ backgroundImage: `url(${heroBgImage})` }}
    >
      <div className="hero-content">
        <div className="hero-badge">
          <div className="hero-badge-dot"></div>
          <span className="hero-badge-text">PREMIUM TOWNSHIP PROJECT</span>
        </div>

        <h1 className="hero-title">
          Your Dream Home Awaits in <span className="hero-title-highlight">Mero Vrindavan Dham</span>
        </h1>
        
        <p className="hero-subtitle">
          Discover premium plots in Vrindavan, Mathura — where modern living blends seamlessly with natural beauty. {' '}
          <span className="hero-subtitle-highlight">Vrindavan , Mathura</span>. More than just land, it’s the foundation for your family’s future. – 
         Premium plots starting from <b className='text-amber-400'>₹16,000</b> onwards.
        </p>
        
        <div className="hero-cta-wrapper">
          <button
            onClick={scrollToGallery}
            className="hero-cta-primary"
          >
            <span>Explore Properties</span>
            <svg className="hero-cta-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
          
          <button
            onClick={handleBrochurDownload}
            className="hero-cta-secondary"
          >
            <svg
                 xmlns="http://www.w3.org/2000/svg"
                 viewBox="0 0 24 24"
                 fill="currentColor"
                 width="20"
                 height="20"
            >
            <path d="M6 2h9l5 5v15a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/>
            <path d="M15 2v5h5"/>
            <path d="M12 11v6"/>
               <path d="M9 14l3 3 3-3"/>
             </svg>

            <span>Download Brochure</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;

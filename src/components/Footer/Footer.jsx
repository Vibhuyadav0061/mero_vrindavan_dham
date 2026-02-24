import './Footer.css';
import merovrindavandhamlogo from '../../assets/images/PlatinumLogo.png';


const Footer = () => {
  const handleWhatsAppClick = () => {
    const phoneNumber = "+918448443047";
    const message = "Hi! I'm interested in Mero Vrindavan Dham Township in Vrindavan , Mathura. Can you provide more information?";
    const url = `https://wa.me/${phoneNumber.replace('+', '')}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleEmailClick = () => {
    window.location.href = "mailto:merovrindavandhamtownship@gmail.com";
  };

  const handleSocialClick = (platform) => {
    const socialLinks = {
      facebook: "https://facebook.com/merovrindavandham",
      instagram: "https://www.instagram.com/the_platinum_city/",
      youtube: "https://www.youtube.com/channel/UCo_kzHU--sSTQ5DHkk7U9sw"
    };
    window.open(socialLinks[platform], '_blank');
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { label: 'Home', sectionId: 'home' },
    { label: 'Plots', sectionId: 'gallery' },
    { label: 'Amenities', sectionId: 'amenities' },
    { label: 'Process', sectionId: 'process' },
    { label: 'Location', sectionId: 'location' },
    { label: 'FAQs', sectionId: 'faq' },
  ];

  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* About Section */}
        <div className="footer-about">
          <div className="footer-logo">
            <img src={merovrindavandhamlogo} alt="Mero Vrindavan Dham" />
            <div className="footer-logo-text">
              <h3>Mero Vrindavan Dham</h3>
              <span>Township</span>
            </div>
          </div>
          <p>
            Experience divine living in a township that blends modern luxury with spiritual serenity. Premium plots available now.
          </p>
          <div className="footer-social">
            <button onClick={() => handleSocialClick('instagram')} aria-label="Instagram">
              <svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919C8.356 2.175 8.741 2.163 12 2.163zm0-2.163C8.741 0 8.356.014 7.053.072 2.698.272.273 2.698.073 7.053.014 8.356 0 8.741 0 12c0 3.259.014 3.644.072 4.947.2 4.354 2.625 6.78 6.98 6.98 1.304.058 1.689.072 4.947.072s3.644-.014 4.947-.072c4.354-.2 6.78-2.625 6.98-6.98.058-1.304.072-1.689.072-4.947s-.014-3.644-.072-4.947C21.728 2.698 19.302.272 14.947.072 13.644.014 13.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"/></svg>
            </button>
            <button onClick={() => handleSocialClick('youtube')} aria-label="YouTube">
               <svg fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </button>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h4 className="footer-section-title">Quick Links</h4>
          <nav>
            <ul>
              {quickLinks.map(link => (
                <li key={link.sectionId}>
                  <button onClick={() => scrollToSection(link.sectionId)} className="footer-link">
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Contact Info */}
        <div className="footer-contact">
          <h4 className="footer-section-title">Get in Touch</h4>
          <address>
            <ul>
              <li>
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                <span>Mathura , Yamuna Express Way, Vrindavan, Mathura - 202141</span>
              </li>
              <li>
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                <button onClick={handleEmailClick} className="footer-link">merovrindavandham117@gmail.com</button>
              </li>
              <li>
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                <span>+91 8448443049 / 47</span>
              </li>
            </ul>
          </address>
        </div>
      </div>

      {/* Sub Footer */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Mero Vrindavan Dham Township. All rights reserved.</p>
        <p>A divine project by Subh Sankalp Estate.</p>
      </div>
    </footer>
  );
};

export default Footer;

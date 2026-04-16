import { useEffect } from 'react';
import './SEOContent.css';

const SEOContent = () => {
  // Active link highlighting on scroll
  useEffect(() => {
    const sidebarLinks = document.querySelectorAll('.seo-sidebar-link');
    const sections = document.querySelectorAll('.seo-content-block');

    const handleScroll = () => {
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 150) {
          current = section.getAttribute('id');
        }
      });

      sidebarLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleLinkClick = (e) => {
    e.preventDefault();
    const targetId = e.currentTarget.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop + 2200, // Offset for fixed header
        behavior: 'smooth'
      });
    }
  };

  const sectionData = [
    { 
      id: 'invest-vrindavan', 
      title: 'Invest in Vrindavan',
      content: 'Mero Vrindavan Dham Township presents a golden opportunity to own a piece of land in one of India\'s most sacred and rapidly developing areas. Our premium plots, ranging from 60 to 200 square yards, are designed to meet diverse investment and residential needs.',
    },
    { 
      id: 'Yamuna Express Way-advantage', 
      title: 'Yamuna Express Way Advantage',
      content: 'Situated directly on National Highway 334D (Mathura ), our township guarantees seamless connectivity to Delhi, Noida, and Agra. This strategic artery is a cornerstone of regional development, placing you minutes away from key commercial and transit hubs.',
    },
    { 
      id: 'why-mero-vrindavan', 
      title: 'Why Mero Vrindavan Dham?',
      content: 'Investing in Vrindavan, Mathura has never been more promising. Mero Vrindavan Dham combines a prime location with world-class infrastructure and a commitment to quality, ensuring your investment is secure and poised for growth. Benefit from high appreciation potential, modern amenities, and a serene environment.',
    },
    { 
      id: 'plots-pricing', 
      title: 'Plots & Pricing',
      content: 'We offer a variety of plot sizes with transparent pricing to suit your budget and future plans. Our basic plots are priced at ₹16,000 per sq. yard, corner plots at ₹18,000 per sq. yard, and commercial plots at ₹20,000 per sq. yard. Every cost is clearly communicated upfront, ensuring a smooth and hassle-free investment experience. With complete transparency and professional guidance, you can invest with total confidence.',
    },
    { 
      id: 'legal-docs', 
      title: 'Legal & Approvals',
      content: 'Rest assured with our meticulous approach to legal documentation. Mero Vrindavan Dham Township has all necessary revenue department clearances and approvals, providing you with a secure and hassle-free ownership experience.',
    },
    { 
      id: 'amenities-list', 
      title: 'World-Class Amenities',
      content: 'Our township is designed for a modern lifestyle, featuring a community clubhouse, landscaped gardens, 24/7 security, and underground utilities. Every detail is crafted to enhance your quality of life.',
    },
    { 
      id: 'investment-benefits', 
      title: 'Investment Benefits',
      content: 'Beyond a place to live, Mero Vrindavan Dham is a smart investment. The area\'s rapid development, coupled with the township\'s premium features, promises significant long-term capital appreciation and rental income potential.',
    },
  ];

  return (
    <section className="seo-content-section">
      <div className="seo-content-container">
        {/* Sidebar Navigation */}
        <aside className="seo-sidebar">
          <div className="seo-sidebar-sticky">
            <h3 className="seo-sidebar-title">On this page</h3>
            <ul className="seo-sidebar-nav">
              {sectionData.map(section => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="seo-sidebar-link" onClick={handleLinkClick}>
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
             <a href="https://wa.me/919557153296" target="_blank" rel="noopener noreferrer" className="sidebar-cta-button">
              💬 WhatsApp Inquiry
            </a>
          </div>
        </aside>

        {/* Main Content */}
        <article className="seo-main-content">
          <header className="seo-content-header">
            <h1 className="seo-main-title">
              Your Gateway to Premium Plots in Vrindavan, Mathura
            </h1>
            <p className="seo-intro">
              Explore exceptional investment opportunities with <strong>Mero Vrindavan Dham Township</strong>, 
              perfectly located on Mathura , Yamuna Express Way. Our premium residential plots offer unparalleled 
              connectivity, modern amenities, and significant appreciation potential.
            </p>
          </header>

          {sectionData.map(section => (
            <section key={section.id} id={section.id} className="seo-content-block">
              <h2 className="seo-section-title">{section.title}</h2>
              <p>{section.content}</p>
            </section>
          ))}
        </article>
      </div>
    </section>
  );
};

export default SEOContent;

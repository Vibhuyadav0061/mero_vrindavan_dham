import { useEffect } from 'react';
import useSEO from './hooks/useSEO';
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import SEOContent from './components/SEOContent/SEOContent'
import PropertyGallery from './components/PropertyGallery/PropertyGallery'
import Amenities from './components/Amenities/Amenities'
import Process from './components/Process/Process'
import LocationMap from './components/LocationMap/LocationMap'
import FAQ from './components/FAQ/FAQ'
import Footer from './components/Footer/Footer'
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton'
import Plans from './components/Plans/Plans.jsx';
import PeacockAnimation from './components/PeacockAnimation/PeacockAnimation';
import LeadChatBot from './components/ChatBot/LeadChatbot.jsx';

function App() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "RealEstateAgent",
        "name": "Mero Vrindavan Dham Township",
        "description": "Premium residential and investment plots on Mathura , Yamuna Express Way, Vrindavan. Close to Jewar Airport and Film City with modern amenities and infrastructure.",
        "url": "https://merovrindavandham.com",
        "telephone": "+91-9557153296",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Mathura , Yamuna Express Way",
          "addressLocality": "Vrindavan Dham Township, Mathura",
          "addressRegion": "Uttar Pradesh",
          "postalCode": "202141",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "27.8974",
          "longitude": "78.0880"
        },
        "areaServed": [
          "Mathura",
          "Vrindavan Dham Township",
          "Vrindavan",
          "Mathura",
          "Jewar"
        ],
        "serviceType": [
          "Residential Plots",
          "Investment Plots",
        ]
      },
      {
        "@type": "LocalBusiness",
        "name": "Mero Vrindavan Dham Township",
        "image": "https://merovrindavandhamplots.com/images/platinum-city-logo.jpg",
        "@id": "https://merovrindavandhamplots.com",
        "url": "https://merovrindavandhamplots.com",
        "telephone": "+91-9557153296",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Mathura , Yamuna Express Way",
          "addressLocality": "Vrindavan, Mathura",
          "addressRegion": "Uttar Pradesh",
          "postalCode": "202141",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "27.8974",
          "longitude": "78.0880"
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday"
          ],
          "opens": "09:00",
          "closes": "18:00"
        },
        "sameAs": [
          "https://www.facebook.com/merovrindavandhamtownship",
          "https://www.instagram.com/merovrindavandhamtownship"
        ]
      }
    ]
  };

  // SEO Configuration
  const seoData = {
    title: "Mero Vrindavan Dham Plots Vrindavan Mathura | Yamuna Express Way ",
    description: "Premium residential & investment plots in Mero Vrindavan Dham Township on Mathura , Yamuna Express Way, Vrindavan. Close to Jewar Airport & Film City. Premium plots with modern amenities.",
    keywords: "plots Vrindavan Mathura, plots Yamuna Express Way, plots Mathura , residential plots Vrindavan, Mero Vrindavan Dham plots, investment plots Mathura, Premium plots",
    author: "Mero Vrindavan Dham Township",
    robots: "index, follow",
    canonical: "https://merovrindavandhamplots.com/platinum-city-plots-Vrindavan-Mathura",
    
    // Open Graph
    ogTitle: "Mero Vrindavan Dham Plots Vrindavan Mathura | Yamuna Express Way ",
    ogDescription: "Premium residential & investment plots in Mero Vrindavan Dham Township on Mathura , Yamuna Express Way, Vrindavan. Close to Jewar Airport & Film City. Premium plots with modern amenities.",
    ogType: "website",
    ogUrl: "https://merovrindavandhamplots.com/platinum-city-plots-Vrindavan-Mathura",
    ogImage: "https://merovrindavandhamplots.com/images/platinum-city-aerial-view.jpg",
    ogSiteName: "Mero Vrindavan Dham Township",
    ogLocale: "en_IN",
    
    // Twitter
    twitterCard: "summary_large_image",
    twitterTitle: "Mero Vrindavan Dham Plots Vrindavan Mathura | Yamuna Express Way ",
    twitterDescription: "Premium residential & investment plots in Mero Vrindavan Dham Township on Mathura , Yamuna Express Way, Vrindavan. Close to Jewar Airport & Film City.",
    twitterImage: "https://merovrindavandhamplots.com/images/platinum-city-aerial-view.jpg",
    twitterUrl: "https://merovrindavandhamplots.com/platinum-city-plots-Vrindavan-Mathura",
    
    // Geo
    geoRegion: "IN-UP",
    geoPlacename: "Vrindavan, Mathura, Uttar Pradesh",
    geoPosition: "27.8974;78.0880",
    icbm: "27.8974, 78.0880",
    
    // Language
    contentLanguage: "en-IN",
    alternateLinks: [
      { hrefLang: "en-IN", href: "https://merovrindavandhamplots.com/platinum-city-plots-Vrindavan-Mathura" },
      { hrefLang: "hi-IN", href: "https://merovrindavandhamplots.com/hi/platinum-city-plots-Vrindavan-Mathura" }
    ],
    
    // Structured Data
    structuredData: structuredData
  };

  // Apply SEO
  useSEO(seoData);

  return (
    <div className="min-h-screen">
      <PeacockAnimation />
      {/* Header */}
      <Header />
      
      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <section id="home">
          <Hero />
          <Plans/>
        </section>
        
        {/* SEO Content Section */}
        <SEOContent />
        
        {/* Property Gallery */}
        <section id="gallery">
          <PropertyGallery />
        </section>
        
        {/* Amenities Section */}
        {/* <section id="amenities">
          <Amenities />
        </section> */}
        
        {/* Process Section */}
        <section id="process">
          <Process />
        </section>
        
        {/* Location & Map Section */}
        <section id="location">
          <LocationMap />
        </section>
        
        {/* FAQ Section */}
        <section id="faq">
          <FAQ />
        </section>
        
      </main>
      
      {/* Footer */}
      <Footer />
      
      {/* Floating WhatsApp Button */}
      {/* <WhatsAppButton 
        phoneNumber="+919557153296"
        message="Hi! I'm interested in Mero Vrindavan Dham Township plots in Vrindavan, Mathura. Can we chat?"
        variant="floating"
      /> */}
      <LeadChatBot/>
    </div>
  )
}

export default App

import React from 'react';
import Navbar from './navbar'; // Ensure the correct path is used
import Footer from './footer';

function EventsGallery() {
  return (
    <div>
      <Navbar />
      <div className="photo-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px', marginTop: '30px' }}>
        {[
          { src: "e1.jpg", alt: "Photo 1", caption: "Bridal shower" },
          { src: "e2.jpg", alt: "Photo 2", caption: "Baby shower" },
          { src: "e3.jpg", alt: "Photo 3", caption: "Weddings" },
          { src: "e4.jpg", alt: "Photo 4", caption: "Funerals" },
          { src: "e5.jpg", alt: "Photo 5", caption: "Celebrations" },
          { src: "e6.jpg", alt: "Photo 6", caption: "Conferences" }
        ].map((item, index) => (
          <div key={index} className="photo-item" style={{ textAlign: 'center', width: '100%', height: '200px', position: 'relative' }}>
            <img src={item.src} alt={item.alt} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '10px' }} />
            <div className="photo-text" style={{ position: 'absolute', bottom: '0%', left: '0', width: '100%', color: '#ffffff', fontWeight: 'bold', padding: '10px' }}>
              {item.caption}
            </div>
          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
}

export default EventsGallery;

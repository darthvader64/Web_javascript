import React from 'react';
import Navbar from './navbar'; // Assuming the Navbar and Footer components are in the same directory
import Footer from './footer';

function AboutUs() {
  return (
    <div>
      <Navbar />
      <div className="about-section" style={{ display: 'flex', justifyContent: 'space-evenly', padding: '40px 10px', minHeight: 'calc(100vh - 110px)' }}>
        <div className="profile" style={{ width: 'calc(50% - 40px)', backgroundColor: '#ffffff', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)', margin: '0 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <img src="eman.jpg" alt="Eman Akbar" style={{ width: '100%', maxWidth: '200px', height: 'auto', marginBottom: '20px' }} />
          <p>Eman Akbar is the founder of Click & Cater. She has spearheaded the concept and growth of our services, bringing innovation and quality to the forefront of event catering.</p>
          <p>Feel free to contact her at emanakbar09@outlook.com</p>
        </div>
        <div className="profile" style={{ width: 'calc(50% - 40px)', backgroundColor: '#ffffff', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)', margin: '0 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <img src="ibtihaj.jpeg" alt="Ibtihaj Haider" style={{ width: '100%', maxWidth: '200px', height: 'auto', marginBottom: '20px' }} />
          <p>Ibtihaj Haider is the co-founder and has played a pivotal role in operational management and creative direction, ensuring every event is memorable.</p>
          <p>Feel free to contact him at ibtihajhaider@gmail.com</p>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default AboutUs;

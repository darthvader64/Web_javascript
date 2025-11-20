import React from 'react';

const Jumbotron = ({ backgroundImage, title, subtitle, buttonText, buttonLink }) => (
  <section style={{ background: `url(${backgroundImage}) no-repeat center center`, backgroundSize: 'cover', borderRadius: '25px', color: '#fff', textAlign: 'center', padding: '100px 20px', position: 'relative', marginTop: '20px' }}>
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0, 0, 0, 0.5)', borderRadius: '25px' }}></div>
    <div style={{ position: 'relative', zIndex: 1 }}>
      <h1 style={{ fontSize: '4em', marginBottom: '0.5em' }}>{title}</h1>
      <p style={{ fontSize: '1.5em', marginBottom: '1.5em' }}>{subtitle}</p>
      <a href={buttonLink} style={{ textDecoration: 'none', display: 'inline-block' }}>
        <button style={{ backgroundColor: '#ff6600', color: '#fff', border: 'none', padding: '15px 30px', fontSize: '1.2em', cursor: 'pointer', borderRadius: '5px' }}>
          {buttonText}
        </button>
      </a>
    </div>
  </section>
);

export default Jumbotron;

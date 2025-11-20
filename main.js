import React from 'react';
import Navbar from './navbar';
import Footer from './footer';
import Jumbotron from './jumbotron';

function Main() {
  return (
    <div>
      <Navbar />
      <Jumbotron
        backgroundImage="url('cooking.jpg')"
        title="EXPLORE OUR VARIOUS MENUS"
        subtitle="Divulge into different menus set to cater to the specific needs of your required events"
        buttonText="EXPLORE MENUS"
        buttonLink="menu.html"
      />
      <EventsSection />
      <EventCategoriesSection />
      <SubscriptionSection />
      <Footer />
    </div>
  );
}

function EventsSection() {
    return (
      <section style={{ display: 'flex', borderRadius: '25px', overflow: 'hidden', margin: '20px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
        <div style={{ flexGrow: 1, padding: '20px', backgroundColor: '#fff' }}>
          <div style={{ color: '#C1272D', fontWeight: 'bold', marginBottom: '10px' }}>EVENTS GALLERY</div>
          <h2 style={{ fontSize: '2.5em', marginBottom: '0.5em' }}>OUR CULINARY JOURNEY</h2>
          <p style={{ fontSize: '1em', marginBottom: '1.5em' }}>Our journey is crafted with dedication, creativity, and an unrelenting commitment to delivering delightful culinary experiences. Join us in savoring the essence of every dish and the stories that unfold.</p>
          <a href="aboutus.html" style={{ textDecoration: 'none' }}>
            <button style={{
              backgroundColor: '#C1272D',
              color: '#fff',
              border: 'none',
              padding: '10px 20px',
              cursor: 'pointer',
              borderRadius: '5px'
            }}>
              READ MORE
            </button>
          </a>
        </div>
      </section>
    );
  }
  

function EventCategoriesSection() {
  return (
    <section style={{ background: '#E9F4FF', borderTopRightRadius: '150px', borderBottomRightRadius: '150px', padding: '50px', margin: '30px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ flexBasis: '40%' }}>
        <div style={{ color: '#C1272D', fontWeight: 'bold', marginBottom: '10px' }}>EVENT CATEGORIES</div>
        <p>If you're looking to cater a birthday, a conference, or even a bridal shower, we have got you covered. Just choose from either the preset menu or customize to your liking.</p>
        <a href="eventsgal.html" style={{ textDecoration: 'none' }}>
          <button style={{ backgroundColor: '#C1272D', color: '#fff', border: 'none', padding: '10px 20px', cursor: 'pointer', borderRadius: '5px' }}>
            SEE MORE
          </button>
        </a>
      </div>
    </section>
  );
}

function SubscriptionSection() {
    return (
      <section style={{
        background: "#FF6A6A",
        borderRadius: '50px',
        padding: '50px',
        textAlign: 'center',
        color: 'white'
      }}>
        <h2 style={{ fontSize: '3em', marginBottom: '0.5em' }}>JOIN THE FOOD MANIA NOW</h2>
        <p style={{ fontSize: '1.2em', marginBottom: '1.5em' }}>Subscribe to receive the latest updates regarding our menus and new additions</p>
        <form style={{ position: 'relative', maxWidth: '600px', margin: 'auto' }}>
          <input type="email" placeholder="Email Address" style={{ width: '70%', padding: '15px', border: 'none', borderRadius: '50px' }} />
          <button type="submit" style={{ position: 'absolute', right: 0, backgroundColor: '#D35400', color: 'white', border: 'none', padding: '15px 30px', borderRadius: '50px', cursor: 'pointer' }}>SUBSCRIBE</button>
        </form>
      </section>
    );
  }
  

export default Main;

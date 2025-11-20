import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

// Import all the components
import Navbar from './components/navbar';
import Footer from './components/footer';
import AboutUs from './components/aboutus';
import Cart from './components/cart';
import EventsGallery from './components/eventsgal';
import Main from './components/main';
import Menu from './components/menu';
import Orders from './components/orders';
import PrivacyPolicy from './components/privacypolicy';
import SignIn from './components/signin';
import SignUp from './components/signup';
import TermsAndConditions from './components/tc';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/events-gallery" element={<EventsGallery />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;

import React from 'react';
import Navbar from './navbar'; // Ensure you import the Navbar and Footer components correctly
import Footer from './footer';

function PrivacyPolicy() {
  return (
    <div>
      <Navbar />
      <main style={{ padding: '20px', backgroundColor: '#f3f3f3' }}>
        <h1>Privacy Policy</h1>
        <p>This site collects and stores information about visitors and customers for the purpose of providing a better service. This page explains what information we collect, how we use it, and how you can control the collection and use of this information.</p>
        <p>We may collect information from visitors and customers such as email addresses, IP addresses, and other personal information. We may use this information to improve our services, send promotional materials, or contact customers with updates or offers.</p>
        <p>We may also use third-party services such as Google Analytics to track and analyze usage data. This helps us better understand how visitors use our site and how we can improve our services.</p>
        <p>We do not sell or share any personal information collected on this site with any third parties. We may share anonymous, aggregated data with third parties for research and analysis purposes.</p>
        <p>We take reasonable measures to protect the information we collect. We use secure servers and follow industry best practices to protect the data we store. However, no data transmission or storage system is completely secure, and we cannot guarantee the security of the data we collect.</p>
        <p>If you have any questions about our privacy policy, please <a href="mailto:info@example.com">contact us</a>.</p>
      </main>
      <Footer />
    </div>
  );
}

export default PrivacyPolicy;

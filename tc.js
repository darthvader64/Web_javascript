import React from 'react';
import Navbar from './navbar'; // Ensure the path to Navbar and Footer is correct
import Footer from './footer';

function TermsAndConditions() {
  return (
    <div>
      <Navbar />
      <main style={{ padding: '20px', backgroundColor: '#f3f3f3' }}>
        <h2>Terms & Conditions</h2>
        <div className="section">
          <p>These terms and conditions outline the rules and regulations for the use of Click website.</p>
          <ul>
            <li>By accessing this website we assume you accept these terms and conditions in full. Do not continue to use Company Name's website if you do not accept all of the terms and conditions stated on this page.</li>
            <li>The following terminology applies to these Terms and Conditions, Privacy Statement and Disclaimer Notice and any or all Agreements: "Client", "You" and "Your" refers to you, the person accessing this website and accepting the Company's terms and conditions. "The Company", "Ourselves", "We", "Our" and "Us", refers to our Company. "Party", "Parties", or "Us", refers to both the Client and ourselves, or either the Client or ourselves. All terms refer to the offer, acceptance and consideration of payment necessary to undertake the process of our assistance to the Client in the most appropriate manner, whether by formal meetings of a fixed duration, or any other means, for the express purpose of meeting the Client's needs in respect of provision of the Company's stated services/products, in accordance with and subject to, prevailing law of Netherlands.</li>
          </ul>
        </div>
        <div className="section">
          <h2>Cookies</h2>
          <p>We employ the use of cookies. By using Company Name's website you consent to the use of cookies in accordance with Company Name’s privacy policy.</p>
          <p>Most of the modern day interactive web sites use cookies to enable us to retrieve user details for each visit. Cookies are used in some areas of our site to enable the functionality of this area and ease of use for those people visiting. Some of our affiliate / advertising partners may also use cookies.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default TermsAndConditions;

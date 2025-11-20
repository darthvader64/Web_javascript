import React from 'react';
import Navbar from './navbar'; // Ensure the path to Navbar and Footer is correct
import Footer from './footer';

function SignIn() {
  return (
    <div>
      <Navbar />
      <div className="container" style={{ maxWidth: '400px', margin: 'auto', marginTop: '20px', backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>Sign In</h1>
        <form action="signin_action.php" method="POST" style={{ width: '100%' }}>
          <label htmlFor="email"><b>Email</b></label>
          <input type="text" placeholder="Enter Email" name="email" required style={{ width: '100%', padding: '10px', margin: '5px 0 20px 0', display: 'inline-block', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box' }} />
          <label htmlFor="password"><b>Password</b></label>
          <input type="password" placeholder="Enter Password" name="password" required style={{ width: '100%', padding: '10px', margin: '5px 0 20px 0', display: 'inline-block', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box' }} />
          <div className="clearfix" style={{ content: "", clear: 'both', display: 'table' }}>
            <button type="submit" className="signin-btn" style={{ width: '100%', padding: '10px', backgroundColor: '#333', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '5px' }}>Sign In</button>
          </div>
        </form>
      </div>
      <Footer />
    </div>
  );
}

export default SignIn;

import React from 'react';
import Navbar from './navbar'; // Ensure the path to Navbar and Footer is correct
import Footer from './footer';

function SignUp() {
  return (
    <div>
      <Navbar />
      <div className="container" style={{ maxWidth: '400px', margin: 'auto', marginTop: '20px', backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h1 style={{ textAlign: 'center' }}>Sign Up</h1>
        <p>Please fill in this form to create an account.</p>
        <hr />
        <form action="action_page.php">
          <label htmlFor="email"><b>Email</b></label>
          <input type="text" placeholder="Enter Email" name="email" required style={{ width: '100%', padding: '10px', margin: '5px 0 20px 0', display: 'inline-block', border: '1px solid #ccc', borderRadius: '4px' }} />
          <label htmlFor="psw"><b>Password</b></label>
          <input type="password" placeholder="Enter Password" name="psw" required style={{ width: '100%', padding: '10px', margin: '5px 0 20px 0', display: 'inline-block', border: '1px solid #ccc', borderRadius: '4px' }} />
          <label htmlFor="psw-repeat"><b>Repeat Password</b></label>
          <input type="password" placeholder="Repeat Password" name="psw-repeat" required style={{ width: '100%', padding: '10px', margin: '5px 0 20px 0', display: 'inline-block', border: '1px solid #ccc', borderRadius: '4px' }} />
          <label>
            <input type="checkbox" checked="checked" name="remember" style={{ marginRight: '5px' }} /> Remember me
          </label>
          <p>By creating an account you agree to our <a href="#" style={{ color: 'dodgerblue' }}>Terms & Privacy</a>.</p>
          <div className="clearfix" style={{ content: "", clear: 'both', display: 'table' }}>
            <button type="button" className="cancelbtn" style={{ width: 'auto', padding: '10px 18px', backgroundColor: '#333', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '5px', margin: '5px', float: 'right' }}>Cancel</button>
            <button type="submit" className="signupbtn" style={{ width: 'auto', padding: '10px 18px', backgroundColor: '#333', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '5px', margin: '5px', float: 'right' }}>Sign Up</button>
          </div>
        </form>
      </div>
      <Footer />
    </div>
  );
}

export default SignUp;

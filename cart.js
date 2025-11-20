import React from 'react';
import Navbar from './navbar'; // Ensure the correct path is used
import Footer from './footer';

function Cart() {
  return (
    <div>
      <Navbar />
      <div className="container" style={{ maxWidth: '800px', margin: 'auto', marginTop: '20px', backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>Shopping Cart</h1>
        <div className="cart-item" style={{ borderBottom: '1px solid #ccc', padding: '10px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="item-details" style={{ display: 'flex', alignItems: 'center' }}>
            <img src="item1.jpg" alt="Item 1" className="item-img" style={{ width: '80px', marginRight: '10px' }}/>
            <div>
              <div className="item-name" style={{ fontWeight: 'bold' }}>Item 1</div>
              <div className="item-price" style={{ color: '#888' }}>$10.00</div>
            </div>
          </div>
          <div style={{ marginRight: '10px' }}>Quantity: 2</div>
          <div style={{ fontWeight: 'bold' }}>$20.00</div>
        </div>
        <div className="cart-item" style={{ borderBottom: '1px solid #ccc', padding: '10px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="item-details" style={{ display: 'flex', alignItems: 'center' }}>
            <img src="item2.jpg" alt="Item 2" className="item-img" style={{ width: '80px', marginRight: '10px' }}/>
            <div>
              <div className="item-name" style={{ fontWeight: 'bold' }}>Item 2</div>
              <div className="item-price" style={{ color: '#888' }}>$15.00</div>
            </div>
          </div>
          <div style={{ marginRight: '10px' }}>Quantity: 1</div>
          <div style={{ fontWeight: 'bold' }}>$15.00</div>
        </div>
        <button className="checkout-btn" style={{ width: '100%', padding: '10px', backgroundColor: '#333', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '5px', marginTop: '20px', hover: { backgroundColor: '#555' } }}>
          Proceed to Checkout
        </button>
      </div>
      <Footer />
    </div>
  );
}

export default Cart;

import React from 'react';
import Navbar from './navbar'; // Ensure the correct path is used
import Footer from './footer';

function Menu() {
  const menuItems = [
    { src: "m7.jpg", alt: "Karhai", description: "Description of Menu Item 1.", price: "$10.99" },
    { src: "m3.jpg", alt: "Haleem", description: "Description of Menu Item 2.", price: "$8.99" },
    { src: "m6.jfif", alt: "Chicken Qourma", description: "Description of Menu Item 3.", price: "$12.99" },
    { src: "m9.jpeg", alt: "Biryani", description: "Description of Menu Item 4.", price: "$9.99" },
    { src: "m4.jpeg", alt: "Pulao", description: "Description of Menu Item 5.", price: "$11.99" },
    { src: "m2.jpeg", alt: "Kheer (Rice pudding)", description: "Description of Menu Item 6.", price: "$7.99" },
    { src: "m5.jpeg", alt: "Halwa", description: "Description of Menu Item 7.", price: "$14.99" },
    { src: "m1.jpeg", alt: "Bakery items", description: "Description of Menu Item 8.", price: "$10.49" },
    { src: "m8.jpeg", alt: "Salads", description: "Description of Menu Item 9.", price: "$13.49" }
  ];

  return (
    <div>
      <Navbar />
      <div className="container" style={{ padding: '16px' }}>
        {menuItems.map((item, index) => (
          <div key={index} className="menu-item" style={{ backgroundColor: '#fff', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', padding: '20px', marginBottom: '20px', textAlign: 'left' }}>
            <img src={item.src} alt={item.alt} style={{ width: '170px', height: '170px', float: 'right', marginBottom: '10px', marginLeft: '10px' }} />
            <h2>{item.alt}</h2>
            <p>{item.description}</p>
            <p className="price" style={{ fontWeight: 'bold', color: '#333', marginBottom: '10px' }}>{item.price}</p>
            <button className="add-to-cart" style={{ backgroundColor: '#333', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer' }}>Add to Cart</button>
          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
}

export default Menu;

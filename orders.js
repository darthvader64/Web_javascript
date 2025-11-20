import React from 'react';
import Navbar from './navbar'; // Make sure the path to Navbar and Footer is correct
import Footer from './footer';

function Orders() {
  const menuItems = [
    { id: 'salad', name: 'Garden Salad' },
    { id: 'hummus', name: 'Spiced Hummus Platter' },
    { id: 'shrimp', name: 'Shrimp Cocktail' },
    { id: 'chicken', name: 'Grilled Chicken Breast' },
    { id: 'beef', name: 'Beef Bourguignon' },
    { id: 'risotto', name: 'Mushroom Risotto' },
    { id: 'salmon', name: 'Maple-Glazed Salmon' },
    { id: 'stirfry', name: 'Vegetable Stir Fry' },
    { id: 'lamb', name: 'Lamb Chops with Mint' }
  ];

  return (
    <div>
      <Navbar />
      <section style={{ backgroundColor: '#ef8383', padding: '20px' }}>
        <h1 style={{ color: '#333' }}>Create Your Custom Menu</h1>
        <p>Select the type of event, customize your menu, and enter the number of people:</p>
        <form style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)', marginBottom: '30px' }}>
          <label htmlFor="event-select">Choose an event:</label>
          <select id="event-select" name="event_type">
            <option value="wedding">Wedding</option>
            <option value="conference">Conference</option>
            <option value="funeral">Funeral</option>
            <option value="birthday">Birthday</option>
            <option value="baby shower">Baby Shower</option>
            <option value="bridal shower">Bridal Shower</option>
            <option value="eid parties">Eid party</option>
          </select>

          <label htmlFor="num-people">Number of People:</label>
          <input type="number" id="num-people" name="number_of_people" min="1" placeholder="Enter number of guests" />

          <div className="menu-items" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', margin: '20px 0' }}>
            {menuItems.map(item => (
              <div key={item.id} className="menu-item">
                <input type="checkbox" id={item.id} name="menu_item" value={item.name} />
                <label htmlFor={item.id}>{item.name}</label>
              </div>
            ))}
          </div>

          <button type="submit" style={{ backgroundColor: '#333', color: 'white', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer' }}>Submit Your Menu</button>
        </form>
      </section>
      <Footer />
    </div>
  );
}

export default Orders;

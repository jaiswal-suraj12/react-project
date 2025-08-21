import React from 'react';
// import './Welcome.css';
import { useNavigate } from 'react-router-dom';

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="welcome-page">
      <div >
        <h1 className='greetingname'>Welcome to Desi-Mart</h1>
        <p className='greetingname'>Discover fashion, electronics,  Grocery ,spices ,Vegetables and more at unbeatable prices.</p>
        <p  className='shopbutton'> <button    onClick={() => navigate('/home')}>Enter Shop</button></p>
       
        
      </div>

      <div className= "wallpaper">
      <img src= "WhatsApp Image 2025-08-01 at 00.23.29.jpeg"  alt= "Desi-Mart"  style={{ width:"100%"
      
      }}
      />
      </div>
    </div>
  );
};

export default Welcome;
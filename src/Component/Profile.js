import React from 'react';

export default function Profile() {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '10px',
      maxWidth: '300px',
      padding: '20px',
      textAlign: 'center',
      fontFamily: 'Arial, sans-serif'
    }}>
      <img 
        src="myself.jpeg" 
        alt="Profile" 
        style={{ width: '100px', borderRadius: '50%' }} 
      />
      <h2>Suraj Kumar </h2>
      <p>Software Engineer passionate about building user-friendly applications.</p>
    </div>
  );
}
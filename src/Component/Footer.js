// import React from 'react'

// export default function Footer() {
  // return (
    
    // <div className="footer">
    // <h1>E-Commerce Dashboard </h1>
    import React from 'react';
import { BsFacebook, BsInstagram, BsTwitter, BsGithub, BsDribbble } from "react-icons/bs";

function Footer() {



  

 return (
    <footer className="footer-last"  style={{ backgroundColor: '#222', color: '#fff', padding: '20px 20px' , fontFamily: 'Arial, sans-serif',margin:0 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', maxWidth: '10000px', margin: 0 }}>
        <div>
          <h4>Company</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>About</a></li>
            <li><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Careers</a></li>
            <li><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Brand Center</a></li>
            <li><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Blog</a></li>
          </ul>
        </div>
        <div>
          <h4>Help Center</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Discord Server</a></li>
            <li><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Twitter</a></li>
            <li><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Facebook</a></li>
            <li><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h4>Legal</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Privacy Policy</a></li>
            <li><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Licensing</a></li>
            <li><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Terms & Conditions</a></li>
          </ul>
        </div>
        <div>
          <h4>Download</h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>iOS</a></li>
            <li><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Android</a></li>
            <li><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>Windows</a></li>
            <li><a href="#" style={{ color: '#ccc', textDecoration: 'none' }}>MacOS</a></li>
          </ul>
        </div>
      </div>

      <div style={{ borderTop: '1px solid #444', marginTop: '30px', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1000px', margin: '0 auto' }}>
        <small>© 2025 Your E-Commerce™. All rights reserved.</small>
        <div style={{ display: 'flex', gap: '15px' }}>
          <a href="#" style={{ color: '#ccc' }}><BsFacebook size={20} /></a>
          <a href="#" style={{ color: '#ccc' }}><BsInstagram size={20} /></a>
          <a href="#" style={{ color: '#ccc' }}><BsTwitter size={20} /></a>
          <a href="#" style={{ color: '#ccc' }}><BsGithub size={20} /></a>
          <a href="#" style={{ color: '#ccc' }}><BsDribbble size={20} /></a>
        </div>
      </div>
    </footer>
  );
}



export default Footer;







import React, { Component } from 'react';
import { Link } from 'react-router-dom';
 class Nav extends Component {

   
  render() {
    return (
      <div>
       
        <ul className='nav-ul'>
        <div className='nav-logo'/>
       <img src="/logo.jpeg"  alt=" " style={{width:50, height:55}}/> 
        

        <li><Link to="/">Home </Link></li>
        <li><Link to="/add"> Add Products </Link></li>
        <li><Link to="/update"> Update Products </Link></li>
        <li><Link to="/logout">Account </Link></li>
        <li><Link to="/profile">Profile </Link></li>
        <li><Link to="/payment "> Payment </Link></li>
        <li><Link to="/signup "> Sign Up</Link></li>
        {/* <li><Link to="/signup "> Sign Up</Link></li> */}
        
        <label className='search-bar'> Search </label>
        <input type="text" placeholder= "search"  />
         
       

        
        
        
         

        </ul>

      </div>
    )
  }
}
export default Nav;
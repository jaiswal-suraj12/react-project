// import logo from './logo.svg';
import './App.css';
import Nav from './Component/Nav';
import { BrowserRouter,Route,Routes } from 'react-router-dom';
import SignUp from './Component/SignUp';
import Profile from './Component/Profile';
import Payment from './Component/Payment';
import PaymentForm from './Component/PaymentForm';
import Welcome from './Component/Welcome';
import AddProduct from './Component/AddProduct';
import Account from './Component/Account';
import UpdateProduct from './Component/UpdateProduct';
import Footer from './Component/Footer';

function App() {
  return (
    <div className="App">
    <BrowserRouter>
     <Nav/> 
     <Payment/>
  
     
     
     
     <Routes>
     <Route path="/" element={< Welcome Desi-Mart /> }/>
      <Route path="/add" element={<AddProduct /> }/>
      <Route path="/update" element={< UpdateProduct/> }/>
      <Route path="/logout" element={< Account/> }/>
      <Route path="/profile" element={<Profile /> }/>
      <Route path="/payment" element={< PaymentForm/> }/>
      <Route path="/signup" element={< SignUp/> }/>
      
     </Routes>
     
      </BrowserRouter>
         <Footer/>
         
    </div>
  );
}

export default App;

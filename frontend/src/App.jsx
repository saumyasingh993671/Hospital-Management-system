import React, { useContext, useEffect} from 'react'
import "./App.css"
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Home from './pages/Home';
import Appointment from './pages/Appointment';
import AboutUs from './pages/AboutUs';
import Register from './pages/Register';
import Login from './pages/Login';
import { ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './components/Navbar';
import { Context } from './main';
import Footer from './components/Footer';
import Nearest from './pages/Nearest';
import PrivateRoute from "./components/PrivateRoute";
import ContactUs from './components/chatbot/ContactUs';
import ChatLauncher from './components/chatbot/ChatLauncher';
import axios from 'axios';


const App = () => {
  const {isAuthenticated, setIsAuthenticated,setUser} = useContext(Context);
  useEffect(()=>{
    const fetchUser =async()=>{
      try{
        const response = await axios.get("http://localhost:4000/api/v1/user/patient/me",{withCredentials: true});
        setIsAuthenticated(true);
        setUser(response.data.user);
      } catch(error)
      {
        setIsAuthenticated(false);
        setUser({});
      }
    };
    fetchUser();
  }, []);
  return (
    <>
     <Router>
      <Navbar/>
       <Routes>
         <Route path='/' element={<Home/>}/>
         <Route path="/contact" element={<PrivateRoute><ContactUs /></PrivateRoute>} />
         <Route path='/appointment' element={<PrivateRoute><Appointment/></PrivateRoute>}/>
         <Route path='/about' element={<PrivateRoute><AboutUs/></PrivateRoute>}/>
         <Route path='/Register' element={<Register/>}/>
         <Route path='/nearestlocation' element={<PrivateRoute><Nearest/></PrivateRoute>}/>
         <Route path='/login' element={<Login/>}/>
       </Routes>
       <ChatLauncher />
       <Footer/>
       <ToastContainer position="top-center"/>
     </Router>
    </>
  )
}

export default App
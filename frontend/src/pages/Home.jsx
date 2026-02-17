import React, { useContext } from 'react'
import Hero from '../components/Hero'
import Biography from '../components/Biography'
import Department from '../components/Department'
import MessageForm from '../components/MessageForm'
import { Context } from "../main";
useContext

const Home = () => {
  const { isAuthenticated } = useContext(Context);
  return (
    <>
      <Hero  className="nearest-hero" title={<>
      <span className="red-text">Welcome to LifeLine HealthCare</span> | Trusted, Smart, and Efficient Hospital Management System
    </>} imageUrl={"/hero.png"}/>
      <Biography imageUrl={"/about.png"}/>
      <Department/>
      {isAuthenticated && <MessageForm />}
    </>
  )
}

export default Home
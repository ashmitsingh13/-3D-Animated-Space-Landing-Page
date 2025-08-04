import React, { use, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero';
import AOS from 'aos';
import 'aos/dist/aos.css';

const App = () => {
  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 600,
      easing: 'ease-in-sine',
      delay: 100,
    });
  }, []);
  return (
    <>
    <div>
      <Navbar />
      <Hero />
    </div>
    </>
  )
}

export default App
import React from 'react';


const Hero = () => {
  return (
    <>
    <div className='bg-[#351858] text-white min-h-[calc(100vh-93px)] flex justify-center items-center overflow-hidden bg-[url("/src/assets/clouds.svg")] bg-bottom bg-no-repeat bg-contain relative'>
      <div className='container mx-auto px-20 text-center grid md:grid-cols-2 place-items-center'>
        <div className='text-center md:text-left space-y-6 py-10 md:py-0 relative z-10'>
          <p data-aos="fade-up">EXPLORE THE UNIVERSE</p>
          <h1 data-aos="fade-up" data-aos-delay="300" className='text-4xl md:text-6xl font-bold'>Start Exploring <br /> All Over The <span className='text-[#f21b74]'>Space</span></h1>
          <p data-aos="fade-up" data-aos-delay="500" data-aos-offset="0" className='text- '>Start to Explore in the Space, Navigate and discover all the wonders of the universe.</p>
          <div data-aos="fade-up" data-aos-delay="700" data-aos-offset="0" className='flex justify-center md:justify-start'>
            <button className='bg-[#f21b74] text-white py-2 px-8 rounded-full hover:scale-105 transition duration-200 shadow-[3px_3px_4px_rgba(0,0,0,0.25),_inset_2px_5px_6px_rgba(255,255,255,0.37),_inset_0px_-5px_6px_rgba(0,0,0,0.37)]'>Get Started</button>
          </div>
        </div>
        <div className='relative'>
           <div data-aos="fade-up-right" data-aos-delay="700" data-aos-duration="1000" className='flex justify-center items-center'>
            <img src="/src/assets/rocket.svg" alt="Rocket" className='max-h-[500px] relative z-10 animate-rocket' />
          </div>
          <img data-aos='fade' data-aos-offset="0" data-aos-ease="ease-out-quad" data-aos-delay="600" src="/src/assets/planet.svg" alt="Planet"  className='absolute top-10 -left-36 opacity-90 h-[150px]' />
          <img data-aos='fade' data-aos-offset="0" data-aos-ease="ease-out-quad" data-aos-delay="900" src="/src/assets/planet.svg" alt="Planet"  className='absolute -top-8 -right-20 opacity-70 h-[70px]' />
        </div>
      </div>
      <img src="/src/assets/clouds-2.svg" alt="Stars" className='absolute bottom-[-180px] md:bottom-[-100px] right-0 h-96 opacity-80' data-aos='fade' />
    </div>
    </>
  )
}

export default Hero
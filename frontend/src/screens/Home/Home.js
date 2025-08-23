import React from 'react';
import NavBar from '../../components/NavBar/NavBar';
import Hero from '../../sections/Hero/Hero';
import Reviews from '../../sections/Reviews/Reviews';
import Menu from '../../sections/Menu/Menu';
import Contact from '../../sections/Contact/Contact';

const Home = () => {
  return (
    <div>
      <NavBar />
      <Hero />
      <Reviews />
      <Menu />
      <Contact />
    </div>
  );
}

export default Home;

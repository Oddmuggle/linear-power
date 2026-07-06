import React from 'react';
import Hero from '../components/Hero';
import Solutions from '../components/Solutions';
import Products from '../components/Products';
import Projects from '../components/Projects';
import CTA from '../components/CTA';

const Home = () => {
  return (
    <>
      <Hero />
      <Solutions />
      <Products />
      <Projects />
      <CTA />
    </>
  );
};

export default Home;
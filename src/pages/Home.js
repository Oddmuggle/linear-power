// pages/Home.js
import React from 'react';
import Hero from '../components/Hero';
import Products from '../components/Products';
import Solutions from '../components/Solutions';
import Projects from '../components/Projects';
import CTA from '../components/CTA';

const Home = () => {
  return (
    <>
      <Hero />
      <Products />
      <Solutions />
      <Projects />
      <CTA />
    </>
  );
};

export default Home;
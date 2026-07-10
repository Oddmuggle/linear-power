import React from 'react';
import Hero from '../components/Hero';
import BrandsCarousel from '../components/BrandsCarousel';
import Solutions from '../components/Solutions';
import Products from '../components/Products';
import Projects from '../pages/Projects';
import CTA from '../components/CTA';

const Home = () => {
  return (
    <>
      <Hero />
      <BrandsCarousel />
      <Solutions />
      <Products />
      <Projects />
      <CTA />
    </>
  );
};

export default Home;
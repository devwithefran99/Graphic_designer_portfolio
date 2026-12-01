import About from '@/components/About';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Work from "@/components/work/Work";
import Resume from '@/components/Resume';
import Contact from '@/components/Contact';
import React from 'react';

const page = () => {
  return (
    <div>
      <Hero />
      <Work />
      <Services />
      <About />
      <Resume/>
      <Contact/>
    </div>
  );
};

export default page;
import React from 'react';
import bannerImageLarge from '../assets/banner.png';  // for md and above
import bannerImageSmall from '../assets/banner_small.png';  // for small screens

const Banner = () => {
  return (
    <section className="relative w-full h-[400px] md:h-[350px] overflow-hidden "> 
      {/* Small screen image (mobile) */}
      <img
        src={bannerImageSmall}
        alt="Banner Small"
        className="w-full h-full object-cover md:hidden" // visible only below md
      />
      {/* Large screen image (tablet & desktop) */}
      <img
        src={bannerImageLarge}
        alt="Banner Large"
        className="w-full h-full object-cover hidden md:block" // hidden below md
      />
    </section>
  );
};

export default Banner;
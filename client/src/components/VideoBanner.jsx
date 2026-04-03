import React from 'react';
import banner from '../assets/banner.png';
import { assets } from '../assets/assets';

const Banner = () => {
  return (
    <section className="relative w-full h-[70vh] md:h-[85vh] overflow-hidden">

      {/* 🖼️ Desktop Image */}
      <img
        src={banner}
        alt="Banner"
        className="absolute top-0 left-0 w-full hidden md:block h-fullobject-contain"
      />

      {/* 📱 Mobile Image */}
      <img
        src={assets.main_banner_bg_sm}
        alt="Mobile Banner"
        className="w-full h-full object-cover md:hidden"
      />

      {/* 🌑 Premium Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

      {/* ✨ Glow Effect (Premium Feel) */}
      {/* <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_60%)]"></div> */}

    </section>
  );
};

export default Banner;
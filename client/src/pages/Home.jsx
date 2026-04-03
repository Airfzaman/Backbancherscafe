import React from 'react';
import { Helmet } from 'react-helmet';
import Categories from '../components/Categories';
import BestSeller from '../components/BestSeller';
import BottomBanner from '../components/BottomBanner';
import NewsLetter from '../components/NewsLetter';
import VideoBanner from '../components/VideoBanner';

const Home = () => {
  return (
    <div className="mt-10">

      {/* SEO for Restaurant */}
      <Helmet>
        <title>Backbenchers Cafe | Order Food Online</title>

        <meta
          name="description"
          content="Order delicious food from Backbenchers Cafe. Enjoy fast delivery, fresh meals, and exclusive offers. Your favorite restaurant just a click away."
        />

        <meta
          name="keywords"
          content="Backbenchers Cafe, food delivery, order food online, restaurant near me, fast food, cafe menu, online food order India"
        />

        {/* Change this later to your domain */}
        <link rel="canonical" href="https://www.backbencherscafe.com/" />

        {/* Open Graph (for sharing) */}
        <meta property="og:title" content="Backbenchers Cafe | Order Food Online" />
        <meta
          property="og:description"
          content="Enjoy fresh and tasty food from Backbenchers Cafe. Fast delivery and best offers available now."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.backbencherscafe.com/" />
        <meta property="og:image" content="/assets/logo.png" />
      </Helmet>
      {/* Sections */}
      <VideoBanner />
      <Categories />
      {/* 🔥 Rename visually in UI (inside component later) */}
      <BestSeller />

      <BottomBanner />

      {/* <NewsLetter /> */}

    </div>
  );
};

export default Home;
import React from 'react';
import { Helmet } from 'react-helmet';
import Banner from '../components/Banner';
import Categories from '../components/Categories';
import MaxBestSeller from '../components/MaxBestSeller';
import BottomBanner from '../components/BottomBanner';
import NewsLetter from '../components/NewsLetter';
import VideoBanner from '../components/VideoBanner';
const MaxSaver = () => {
  return (
    <div className="mt-5">
      <Helmet>
        <title>Max Saver - Best Grocery Deals & Discounts | Groberyy</title>
        <meta name="description" content="Explore Max Saver deals with YourBrand. Discover massive discounts on groceries, vegetables, snacks, and more. Limited-time savings!" />
        <meta name="keywords" content="max saver, grocery offers, vegetable deals, cheap groceries, online grocery shopping, YourBrand" />
        <link rel="canonical" href="https://yourwebsite.com/max-saver" />
      </Helmet>

      <Banner />
      <Categories />
      <MaxBestSeller />
      <BottomBanner />
      <NewsLetter />

      <section className="text-gray-800 text-sm mt-6 max-w-3xl mx-auto px-4">
        <h2 className="text-xl font-bold mb-2">Save Big on Groceries with Max Saver</h2>
        <p>
          Enjoy huge discounts on your favorite grocery items with <strong>Max Saver</strong>. From fresh vegetables to daily essentials, YourBrand brings you the best online deals with fast delivery and secure checkout.
        </p>
        <p className="mt-2">
          Make the most of every rupee. Shop smarter, live better with <strong>Max Saver grocery offers</strong> on YourBrand.
        </p>
      </section>
    </div>
  );
};

export default MaxSaver;
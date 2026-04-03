// const NotServiceable = () => {
//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
//       <h1 className="text-3xl font-bold text-red-600 mb-4">
//         Oops! We’re not in your area yet.
//       </h1>
//       <p className="text-gray-600 max-w-md">
//         We're expanding fast and will reach your area soon.
//         Please check back later.
//       </p>
//     </div>
//   );
// };

// export default NotServiceable;

// export default Banner;
import React from 'react';
import bannerImageLarge from '../assets/area_banner.png';  // for md and above
import bannerImageSmall from '../assets/area_banner_small.png';  // for small screens

const Banner = () => {
  return (
    <section className="relative w-full h-[450px] md:h-[500px] overflow-hidden pt-15">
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


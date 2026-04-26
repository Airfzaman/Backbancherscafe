import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { assets } from '../assets/assets';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';
import logoImage from '../assets/logo.png';
import MobilelogoImage from '../assets/logo.png';
import LocationModal from './LocationModal';
import { getDistanceFromLatLonInKm } from "../utils/distance";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [location, setLocation] = useState("Select Location");

  const {
    user,
    setUser,
    setShowUserLogin,
    navigate,
    setSearchQuery,
    searchQuery,
    getCartCount,
    axios,
  } = useAppContext();

  const logout = async () => {
    try {
      // const { data } = await axios.get('/api/user/logout');
      const { data } = await axios.get('/user/logout');
      if (data.success) {
        toast.success(data.message);
        setUser(null);
        navigate('/');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (searchQuery.length > 0) {
      navigate('/menu'); // 🔥 changed products → menu
    }
  }, [searchQuery]);

  const checkIfLocationIsServiceable = (lat, lng, address) => {
    const centerLat = parseFloat(import.meta.env.VITE_SERVICE_CENTER_LAT);
    const centerLng = parseFloat(import.meta.env.VITE_SERVICE_CENTER_LNG);
    const maxDistance = parseFloat(import.meta.env.VITE_SERVICE_RADIUS_KM);

    const distance = getDistanceFromLatLonInKm(centerLat, centerLng, lat, lng);

    if (distance <= maxDistance) {
      setLocation(address);
      setShowLocationModal(false);
      toast.success("We deliver in your area!");
      navigate("/");
    } else {
      setShowLocationModal(false);
      toast.error("Sorry, this location is not serviceable.");
      navigate("/not-serviceable");
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full bg-gray-900 text-gray-200 shadow-lg z-50 border-b border-gray-800">
        <div className="flex items-center justify-between m-4">

          {/* LEFT SECTION */}
          <div className="flex items-center gap-4">
            <NavLink to="/" onClick={() => setOpen(false)}>
              <img className="block lg:hidden h-9" src={MobilelogoImage} alt="Mobile Logo" />
              <img className="hidden lg:block h-12" src={logoImage} alt="Desktop Logo" />
            </NavLink>

            {/* Location */}
            <div className="p-2 rounded hover:bg-gray-800 cursor-pointer transition">
              <button
                onClick={() => setShowLocationModal(true)}
                className="text-left flex flex-col items-start group"
              >
                <span className="lg:text-sm text-xs font-semibold text-gray-100 group-hover:text-white">
                  Delivering to your location
                </span>

                <div className="flex items-center gap-1">
                  <MapPin className="lg:w-4 lg:h-4 w-3 h-3 text-green-500" />
                  <span className="text-xs text-gray-400 truncate max-w-[150px]">
                    {location}
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* DESKTOP MENU */}
          <div className="hidden sm:flex items-center gap-8 text-sm">

            <NavLink to="/" className="hover:text-white transition">Home</NavLink>
            <NavLink to="/menu" className="hover:text-white transition">Menu</NavLink>
            <NavLink to="/contact" className="hover:text-white transition">Contact</NavLink>

            {/* Search */}
            <div className="hidden lg:flex items-center gap-2 border border-gray-700 px-3 rounded-full bg-gray-800">
              <input
                onChange={(e) => setSearchQuery(e.target.value)}
                className="py-1.5 w-full bg-transparent outline-none text-gray-200 placeholder-gray-500"
                type="text"
                placeholder="Search food..."
              />
              <img src={assets.search_icon} alt="search" className="w-4 h-4 opacity-70" />
            </div>

            {/* Cart */}
            <div onClick={() => navigate('/cart')} className="relative cursor-pointer">
              <img src={assets.nav_cart_icon} alt="cart" className="w-6 opacity-80 invert" />
              <button className="absolute -top-2 -right-3 text-xs text-white bg-red-600 w-[18px] h-[18px] rounded-full">
                {getCartCount()}
              </button>
            </div>

            {/* Auth */}
            {!user ? (
              <button
                onClick={() => setShowUserLogin(true)}
                className="px-6 py-2 bg-gray-800 border border-gray-700 hover:bg-gray-900 cursor-pointer transition text-white rounded-full"
              >
                Login
              </button>
            ) : (
              <div className="relative group">
                <img src={assets.profile_icon} className="w-10" alt="" />
                <ul className="hidden group-hover:block absolute top-10 right-0 bg-gray-800 border border-gray-700 py-2 w-32 rounded-md text-sm z-40">
                  <li
                    onClick={() => navigate('my-orders')}
                    className="p-2 hover:bg-gray-700 cursor-pointer"
                  >
                    My Orders
                  </li>
                  <li
                    onClick={logout}
                    className="p-2 hover:bg-gray-700 cursor-pointer"
                  >
                    Logout
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* MOBILE */}
          <div className="flex items-center gap-6 sm:hidden">
            <div onClick={() => navigate('/cart')} className="relative cursor-pointer">
              <img src={assets.nav_cart_icon} alt="cart" className="w-6 invert" />
              <button className="absolute -top-2 -right-3 text-xs text-white bg-red-600 w-[18px] h-[18px] rounded-full">
                {getCartCount()}
              </button>
            </div>

            <button onClick={() => setOpen(!open)}>
              <img src={assets.menu_icon} alt="menu" className="invert" />
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {open && (
          <div className="bg-gray-900 border-t border-gray-800 py-4 px-6 flex flex-col gap-3 sm:hidden text-gray-300">
            <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
            <NavLink to="/menu" onClick={() => setOpen(false)}>Menu</NavLink>
            {user && (
              <NavLink to="/my-orders" onClick={() => setOpen(false)}>My Orders</NavLink>
            )}
            <NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>

            {!user ? (
              <button
                onClick={() => {
                  setOpen(false);
                  setShowUserLogin(true);
                }}
                className="px-6 py-2 mt-2 bg-gray-800 rounded-full text-white"
              >
                Login
              </button>
            ) : (
              <button
                onClick={logout}
                className="px-6 py-2 mt-2 bg-gray-800 rounded-full text-white"
              >
                Logout
              </button>
            )}
          </div>
        )}

        {/* Location Modal */}
        {showLocationModal && (
          <LocationModal
            onClose={() => setShowLocationModal(false)}
            onDetectLocation={() => {
              if (!window.google?.maps) {
                toast.error("Google Maps not loaded");
                return;
              }

              navigator.geolocation.getCurrentPosition(
                ({ coords }) => {
                  const { latitude, longitude } = coords;
                  const geocoder = new window.google.maps.Geocoder();

                  geocoder.geocode(
                    { location: { lat: latitude, lng: longitude } },
                    (results, status) => {
                      if (status === "OK" && results?.length > 0) {
                        const address = results[0].formatted_address;
                        checkIfLocationIsServiceable(latitude, longitude, address);
                      } else {
                        toast.error("Unable to fetch address");
                      }
                    }
                  );
                },
                () => toast.error("Please allow location access")
              );
            }}
            onPlaceSelect={(address, lat, lng) => {
              checkIfLocationIsServiceable(lat, lng, address);
            }}
          />
        )}
      </nav>
    </>
  );
};

export default Navbar;

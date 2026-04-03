import React, { useState, useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import LocationModal from "../components/LocationModal";
import { assets } from "../assets/assets";
import { getDistanceFromLatLonInKm } from "../utils/distance";



const InputField = ({ type, placeholder, name, handleChange, address }) => (
  <input
    className="w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-500 focus:border-primary transition"
    type={type}
    placeholder={placeholder}
    onChange={handleChange}
    name={name}
    value={address[name]}
    required
  />
);

const AddAddress = () => {
  const { axios, user, navigate, setDeliveryDistance } = useAppContext();
  const { setShowUserLogin, setPostLoginRedirect} = useAppContext();
  const [address, setAddress] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
    latitude: null,
    longitude: null,
  });

  const [showLocationModal, setShowLocationModal] = useState(false);
  // const [postLoginRedirect, setPostLoginRedirect] = useState(null);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const calculateDistance = async (lat2, lng2) => {
    const lat1 = 28.6139;
    const lng1 = 77.2090;

    const toRad = (value) => (value * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;

    setDeliveryDistance(Math.round(distance));
  };

  const checkIfLocationIsServiceable = (lat, lng) => {
    const centerLat = parseFloat(import.meta.env.VITE_SERVICE_CENTER_LAT);
    const centerLng = parseFloat(import.meta.env.VITE_SERVICE_CENTER_LNG);
    const maxDistance = parseFloat(import.meta.env.VITE_SERVICE_RADIUS_KM);

    const distance = getDistanceFromLatLonInKm(centerLat, centerLng, lat, lng);
    setDeliveryDistance(Math.round(distance));

    if (distance <= maxDistance) {
      toast.success("We deliver in your area!");
      return true;
    } else {
      toast.error("Sorry, this location is not serviceable.");
      navigate("/not-serviceable");
      return false;
    }
  };

  const handlePlaceSelect = async (selectedAddress, lat, lng) => {
    try {
      const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${apiKey}`
      );
      const data = await res.json();

      if (data.status === "OK" && data.results.length > 0) {
        const components = data.results[0].address_components;
        const getComponent = (types) => {
          const comp = components.find((c) =>
            types.some((type) => c.types.includes(type))
          );
          return comp ? comp.long_name : "";
        };

        const updated = {
          street: getComponent(["route", "sublocality"]),
          city: getComponent(["locality"]),
          state: getComponent(["administrative_area_level_1"]),
          zipcode: getComponent(["postal_code"]),
          country: getComponent(["country"]),
          latitude: lat,
          longitude: lng,
        };

        if (checkIfLocationIsServiceable(lat, lng)) {
          setAddress((prev) => ({ ...prev, ...updated }));
          toast.success("Address auto-filled from location");
          setShowLocationModal(false);
        }
      } else {
        toast.error("Failed to retrieve address");
      }
    } catch (err) {
      toast.error("Error getting address from coordinates");
    }
  };

  const geocodeManualAddress = async () => {
    const fullAddress = `${address.street}, ${address.city}, ${address.state}, ${address.country}, ${address.zipcode}`;
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

    try {
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
          fullAddress
        )}&key=${apiKey}`
      );
      const data = await res.json();

      if (data.status === "OK" && data.results.length > 0) {
        const location = data.results[0].geometry.location;
        setAddress((prev) => ({
          ...prev,
          latitude: location.lat,
          longitude: location.lng,
        }));

        return checkIfLocationIsServiceable(location.lat, location.lng);
      } else {
        toast.error("Failed to auto-detect coordinates from address");
        return false;
      }
    } catch (err) {
      toast.error("Error geocoding address");
      return false;
    }
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation not supported");
      return;
    }
    setShowLocationModal(true);
  };

  // const onSubmitHandler = async (e) => {
  //   e.preventDefault();

  //   if (!address.latitude || !address.longitude) {
  //     const success = await geocodeManualAddress();
  //     if (!success) return;
  //   }
  //   if (checkIfLocationIsServiceable(address.latitude, address.longitude)) {
  //   try {
  //     const { data } = await axios.post("/api/address/add", {
  //       address,
  //       userId: user._id,
  //     });

  //     if (data.success) {
  //       toast.success(data.message);
  //       navigate("/cart");
  //     } else {
  //       toast.error(data.message);
  //     }
  //   } catch (error) {
  //     toast.error(error.message || "Something went wrong");
  //   }
  // } 
  // };

  const onSubmitHandler = async (e) => {
  e.preventDefault();

  // Step 1: If latitude/longitude are not available, geocode manually typed address
  if (!address.latitude || !address.longitude) {
    const fullAddress = `${address.street}, ${address.city}, ${address.state}, ${address.country}, ${address.zipcode}`;
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

    try {
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(fullAddress)}&key=${apiKey}`
      );
      const data = await res.json();

      if (data.status === "OK" && data.results.length > 0) {
        const location = data.results[0].geometry.location;
        address.latitude = location.lat;
        address.longitude = location.lng;
      } else {
        toast.error("Failed to auto-detect coordinates from address");
        return;
      }
    } catch (err) {
      toast.error("Error geocoding address");
      return;
    }
  }
  // Step 2: Check if coordinates are serviceable
  // const checkIfLocationIsServiceable = (lat, lng) => {
  //   const centerLat = parseFloat(import.meta.env.VITE_SERVICE_CENTER_LAT);
  //   const centerLng = parseFloat(import.meta.env.VITE_SERVICE_CENTER_LNG);
  //   const maxDistance = parseFloat(import.meta.env.VITE_SERVICE_RADIUS_KM);

  //   const distance = getDistanceFromLatLonInKm(centerLat, centerLng, lat, lng);
  //   setDeliveryDistance(Math.round(distance));

  //   if (distance <= maxDistance) {
  //     toast.success("We deliver in your area!");
  //     return true;
  //   } else {
  //     toast.error("Sorry, this location is not serviceable.");
  //     navigate("/not-serviceable");
  //     return false;
  //   }
  // };

  // Step 2: Check if location is within serviceable area
  // const centerLat = parseFloat(import.meta.env.VITE_SERVICE_CENTER_LAT);
  // const centerLng = parseFloat(import.meta.env.VITE_SERVICE_CENTER_LNG);
  // const maxDistance = parseFloat(import.meta.env.VITE_SERVICE_RADIUS_KM);

  // const toRad = (value) => (value * Math.PI) / 180;
  // const R = 6371;
  // const dLat = toRad(address.latitude - centerLat);
  // const dLng = toRad(address.longitude - centerLng);
  // const a =
  //   Math.sin(dLat / 2) ** 2 +
  //   Math.cos(toRad(centerLat)) *
  //     Math.cos(toRad(address.latitude)) *
  //     Math.sin(dLng / 2) ** 2;
  // const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  // const distance = R * c;

  // if (distance > maxDistance) {
  //   toast.error("This location is not serviceable.");
  //   navigate("/not-serviceable");
  //   return;
  // }
  const isServiceable = checkIfLocationIsServiceable(address.latitude, address.longitude);
  if (!isServiceable) return; // ⛔ Prevent saving if not serviceable
  // Step 3: Save address
  try {
    const { data } = await axios.post("/api/address/add", {
      address,
      userId: user._id,
    });

    if (data.success) {
      toast.success(data.message);
      navigate("/cart");
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    toast.error(error.message || "Something went wrong");
  }
};


  // useEffect(() => {
  //   if (!user) navigate("/cart");
  // }, []);

useEffect(() => {
  if (!user) {
    toast.error("Please log in to continue");
    setPostLoginRedirect("/add-address");
    setShowUserLogin(true);  // opens login modal from navbar
  }
}, []);


  return (
    <div className="mt-16 pb-16 px-4">
      {showLocationModal && (
        <LocationModal
          onClose={() => setShowLocationModal(false)}
          onDetectLocation={() => {
            navigator.geolocation.getCurrentPosition(
              ({ coords }) => {
                handlePlaceSelect("Detected", coords.latitude, coords.longitude);
              },
              () => toast.error("Location permission denied"),
              { enableHighAccuracy: true }
            );
          }}
          onPlaceSelect={handlePlaceSelect}
        />
      )}

      <p className="text-2xl md:text-3xl text-gray-500">
        Add Shipping <span className="font-semibold text-primary">Address</span>
      </p>

      <div className="flex flex-col-reverse md:flex-row justify-between mt-10 gap-10">
        <div className="flex-1 max-w-md w-full">
          <form onSubmit={onSubmitHandler} className="space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <InputField name="firstName" type="text" placeholder="First Name" handleChange={handleChange} address={address} />
              <InputField name="lastName" type="text" placeholder="Last Name" handleChange={handleChange} address={address} />
            </div>

            <InputField name="email" type="email" placeholder="Email address" handleChange={handleChange} address={address} />
            <InputField name="street" type="text" placeholder="Street" handleChange={handleChange} address={address} />

            <div className="grid grid-cols-2 gap-4">
              <InputField name="city" type="text" placeholder="City" handleChange={handleChange} address={address} />
              <InputField name="state" type="text" placeholder="State" handleChange={handleChange} address={address} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <InputField name="zipcode" type="number" placeholder="Zip code" handleChange={handleChange} address={address} />
              <InputField name="country" type="text" placeholder="Country" handleChange={handleChange} address={address} />
            </div>

            <InputField name="phone" type="text" placeholder="Phone" handleChange={handleChange} address={address} />

            <div className="block md:hidden">
              <button
                type="button"
                onClick={getCurrentLocation}
                className="w-full bg-gray-100 border border-gray-300 text-sm py-3 rounded hover:bg-gray-200 transition mb-4"
              >
                Use Current Location
              </button>
            </div>

            <button className="w-full bg-primary text-white py-3 hover:bg-primary-dull transition cursor-pointer uppercase">
              Save address
            </button>
          </form>
        </div>

        <div className="flex flex-col items-center md:items-end">
          <img
            className="w-full max-w-[300px] md:mr-8"
            src={assets.add_address_iamge}
            alt="Add Address"
          />
          <button
            type="button"
            onClick={getCurrentLocation}
            className="hidden md:inline-block mt-6 bg-gray-100 border border-gray-300 text-sm px-4 py-2 rounded hover:bg-gray-200 transition"
          >
            Use Current Location
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddAddress;

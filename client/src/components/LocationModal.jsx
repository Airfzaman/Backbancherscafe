import React, { useRef, useEffect } from "react";
import { MapPin } from "lucide-react";

const LocationModal = ({ onClose, onDetectLocation, onPlaceSelect }) => {
  const inputRef = useRef(null);

  useEffect(() => {
    if (!window.google || !inputRef.current) return;

    const autocomplete = new window.google.maps.places.Autocomplete(
      inputRef.current,
      {
        types: ["geocode"],
        componentRestrictions: { country: "in" },
      }
    );

    autocomplete.addListener("place_changed", () => {
      const place = autocomplete.getPlace();
      if (place.formatted_address && place.geometry) {
        const address = place.formatted_address;
        const lat = place.geometry.location.lat();
        const lng = place.geometry.location.lng();
        onPlaceSelect(address, lat, lng);
      }
    });

    return () => {
      window.google.maps.event.clearInstanceListeners(autocomplete);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-4">

      {/* MODAL */}
      <div className="relative w-full max-w-md rounded-2xl border border-gray-800 bg-gradient-to-b from-gray-900 to-gray-950 shadow-2xl p-6">

        {/* HEADER */}
        <p className="text-sm text-gray-400 mb-2">
          Welcome to{" "}
          <span className="text-white font-semibold">
            BackbenchersCafe
          </span>
        </p>

        {/* INFO */}
        <div className="flex items-start gap-3 mb-5">
          <div className="bg-gray-800 p-2 rounded-lg">
            <MapPin className="text-gray-300 w-4 h-4" />
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Provide your delivery location to see nearby products and offers
          </p>
        </div>

        {/* ACTIONS */}
        <div className="flex flex-col gap-4">

          {/* DETECT BUTTON */}
          <button
            onClick={onDetectLocation}
            className="w-full bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-white py-2.5 rounded-lg text-sm font-medium transition shadow-md"
          >
            Detect my location
          </button>

          {/* OR */}
          <div className="flex items-center gap-2 text-gray-500 text-xs">
            <div className="flex-1 h-[1px] bg-gray-800"></div>
            OR
            <div className="flex-1 h-[1px] bg-gray-800"></div>
          </div>

          {/* INPUT */}
          <input
            ref={inputRef}
            type="text"
            placeholder="Search delivery location"
            className="w-full bg-gray-900 border border-gray-800 text-gray-200 placeholder-gray-500 px-4 py-2.5 rounded-lg text-sm outline-none focus:ring-2 focus:ring-gray-700 transition"
          />

        </div>

        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-white text-lg transition"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default LocationModal;
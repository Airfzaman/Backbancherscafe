import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AppContextProvider } from './context/AppContext.jsx'
// import { HelmetProvider } from "react-helmet-async";
import { loadGoogleMapsScript } from './utils/loadGoogleMaps';
// import '@googlemaps/extended-component-library/placeautocomplete/LocationModal.js';
loadGoogleMapsScript();
createRoot(document.getElementById('root')).render(
  // <HelmetProvider>
  <BrowserRouter>
    <AppContextProvider>
      <App />
    </AppContextProvider>
  </BrowserRouter>
  // </HelmetProvider>,
)

// src/main.jsx or index.jsx

// import { createRoot } from 'react-dom/client';
// import './index.css';
// import App from './App.jsx';
// import { BrowserRouter } from 'react-router-dom';
// import { AppContextProvider } from './context/AppContext.jsx';
// import { LoadScript } from '@react-google-maps/api';

// createRoot(document.getElementById('root')).render(
//   <LoadScript
//     googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}
//     libraries={['places']} // for autocomplete
//   >
//     <BrowserRouter>
//       <AppContextProvider>
//         <App />
//       </AppContextProvider>
//     </BrowserRouter>
//   </LoadScript>
// );

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Traveldestinations from "./pages/Traveldestinations";
import AIPlanner from "./pages/AIPlanner";

import Tokyo from "./pages/Tokyo";
import Paris from "./pages/Paris";
import Dubai from "./pages/Dubai";
import Maldives from "./pages/Maldives";
import Santorini from "./pages/Santorini";
import Iceland from "./pages/Iceland";
import Bali from "./pages/Bali";
import ScrollToTop from "./components/ScrollToTop";

import Signup from "./pages/Signup";
import MyTrips from "./pages/MyTrips";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Traveldestinations" element={<Traveldestinations />} />
        <Route path="/aiplanner" element={<AIPlanner />} />
        
        <Route path="/tokyo" element={<Tokyo />} />
        <Route path="/paris" element={<Paris />} />
        <Route path="/dubai" element={<Dubai />} />
        <Route path="/maldives" element={<Maldives />} />
        <Route path="/santorini" element={<Santorini />} />
        <Route path="/iceland" element={<Iceland />} />
        <Route path="/bali" element={<Bali />} />
      
        <Route path="/signup" element={<Signup />} />
        <Route path="/my-trips" element={<MyTrips />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

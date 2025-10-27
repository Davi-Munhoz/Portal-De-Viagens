import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import "./App.css";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Paris from "./pages/Paris";
import Tokyo from "./pages/Tokyo";
import NewYork from "./pages/NewYork";
import Rio from "./pages/Rio";
import Cairo from "./pages/Cairo";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content" role="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/paris" element={<Paris />} />
          <Route path="/tokyo" element={<Tokyo />} />
          <Route path="/newyork" element={<NewYork />} />
          <Route path="/rio" element={<Rio />} />
          <Route path="/cairo" element={<Cairo />} />
          <Route path="/contato" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
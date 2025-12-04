import { useState } from "react";
import "./App.css";
import Menu from "./pages/Menu";
import Home from "./pages/Home";
import Reservations from "./pages/Reservations";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element = {<Menu />} />
          <Route path="/reservations" element = {<Reservations />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;

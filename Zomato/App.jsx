import React from 'react'
import Header from './src/Components/Header'
import Hero from './src/Components/Hero'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './src/Components/Home';
import Restuarants from './src/Components/Restuarants';
import ScrollToTop from './src/Components/ScrollToTop';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/restuarants" element={<Restuarants />}></Route>
      </Routes>
    </>
  );
}

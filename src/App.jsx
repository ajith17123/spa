import { useState } from 'react';
import { useEffect } from 'react';
import React from "react";
import {BrowserRouter,Routes,Route, HashRouter} from "react-router-dom";
import Home from './components/Home';
import Product from './components/Product';
import Login from './components/Login';
import Spe from './components/Spe';
import './App.css'
import AOS from 'aos';
import 'aos/dist/aos.css';



function App() {
    useEffect(
      () => {
        AOS.init({
            duration: 1000,
            once: false,
          })
            } , []
            );
  return (
  <HashRouter>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/product' element={<Product/>} />
      <Route path='/login' element={<Login/>} />
      <Route path='/spe' element={<Spe/>} />
    </Routes>
  </HashRouter>
  )
}

export default App

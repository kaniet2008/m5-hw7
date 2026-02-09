import React from 'react';
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { HomePage } from './pages/HomePage';
import { DetailPage } from './pages/DetailPage';
import { ContactPage } from './pages/ContactPage';

function App() {

  return (

    <BrowserRouter>
    <Routes>
      <Route path='/' element={<HomePage />}/>
      <Route path='/detail/:id' element={<DetailPage />}/>
      <Route path='/contact' element={<ContactPage />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App;
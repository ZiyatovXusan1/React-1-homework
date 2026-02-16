import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Products from './components/Products'
import Certificates from './components/Certificates'
import OurGroup from './components/OurGroup'
import AboutUs from './components/AboutUs'
import News from './components/News'
import Contacts from './components/Contacts'
import Header from './Header'
import TopMain from './componentsUI/TopMain'
import AboutCompony from './componentsUI/AboutCompony'
import CerteficatesUI from './componentsUI/CerteficatesUI'
import OurProducts from './componentsUI/OurProducts'
import Information from './componentsUI/Information'
import Creators from './componentsUI/Creators'
import NewsUI from './componentsUI/NewsUI'
import Footer from './componentsUI/Footer'

function App() {
  return (
    <BrowserRouter>
    <Header />
    <TopMain />
    <AboutCompony />
    <CerteficatesUI />
    <OurProducts />
    <Information />
    <Creators />
    <NewsUI />
    <Footer />
        <Routes>
          <Route path='/products' element={<Products />}></Route>
          <Route path='/certificates' element={<Certificates />}></Route>
          <Route path='/ourgroup' element={<OurGroup />}></Route>
          <Route path='/aboutus' element={<AboutUs />}></Route>
          <Route path='/news' element={<News />}></Route>
          <Route path='/contacts' element={<Contacts />}></Route>
        </Routes>
    </BrowserRouter>
    
  )
}

export default App
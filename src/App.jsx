import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import RoomDetails from './pages/RoomDetails'
import CheckOut from './pages/CheckOut'
import RoomsDet from './pages/RoomsDet'
import Room from './pages/Room'
import TourDetails from './pages/TourDetails'
import TourPackageDetails from './pages/TourPackageDetails'
import OurServices from './pages/OurServices'
import AboutUs from './pages/AboutUs'
import Gallery from './pages/Gallery'


function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/rooms/:room' element={<RoomsDet/>}/>
        <Route path='/checkout' element={<CheckOut/>} />
        <Route path='/rooms/details/:room' element={<RoomDetails/>}/>
        <Route path='/rooms' element={<Room/>}/>
        <Route path='/tour' element={<TourDetails/>} />
        <Route path='/tour/:tours' element={<TourPackageDetails/>} />
        <Route path='/service' element={<OurServices/>}/>
        <Route path='/aboutus' element={<AboutUs/>}/>
        <Route path='/gallery' element={<Gallery/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

import { useState } from 'react'
import './App.css'
import TopNavbar from './components/TopNavbar'
import Home from './components/Home'
import About from './components/About'
import Services from './components/Services'
import Products from './components/Products'
import Contact from './components/Contact'  
import Footer from './components/Footer'

function App() {
  const products = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    price: 129999,
    image: "../src/assets/images/iphone15_1.jpg"
  },
  {
    id: 2,
    name: "Samsung Galaxy S23",
    price: 89999,
    image: "../src/assets/images/s23_1.jpg"
  },
  {
    id: 3,
    name: "OnePlus 15",
    price: 74999,
    image: "../src/assets/images/oneplus15.webp"
  },
  {
    id: 4,
    name: "MacBook Air M2",
    price: 109999,
    image: "../src/assets/images/macbook.jpg"
  },
  {
    id: 5,
    name: "IQOO 15",
    price: 73999,
    image: "../src/assets/images/iqoo15.png"
  },
  {
    id: 6,
    name: "Iphone 17 Pro",
    price: 134999,
    image: "../src/assets/images/iphone17pro.webp"
  }
];



  return (
   <div>
    <TopNavbar></TopNavbar>
    <Home></Home>
    <About></About>
    <Services></Services>
    <Products products={products}></Products>
    <Contact></Contact>
    <Footer></Footer>
   </div>
  )
}

export default App

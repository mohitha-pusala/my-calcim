import { useState } from 'react'
import './App.css'
import CalculatorCard from './components/CalculatorCard'
import Header from './components/Header'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header/>
      <CalculatorCard/>
      <Footer/>
    </>
  )
}

export default App;
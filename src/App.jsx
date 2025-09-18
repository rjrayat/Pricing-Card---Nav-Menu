import { Suspense } from 'react'
import './App.css'
import Hero from './Components/Hero/Hero'
import DaisyBar from './Components/Navbar/DaisyBar'
import { Navbar } from './Components/Navbar/Navbar'
import Prices from './Components/Price/Prices'
import Chart from './Components/Chart/Chart'
import Example from './Components/Chart/Chart'

function App() {
 

  const pricePromise = fetch('price.json').then(res => res.json())

  return (
    <>
      <header>
        <Navbar></Navbar>
      </header>
      <main>
        {/* <Hero></Hero> */}
        <Suspense fallback={<span className="loading loading-spinner text-warning"></span>}>
          <Prices pricePromise={pricePromise}></Prices>
        </Suspense>

        <Chart></Chart>
        
      </main>
    </>
  )
}

export default App

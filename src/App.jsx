import { useState } from 'react'
import './App.css'
import Welcome from './components/Welcome'
import About from './components/About'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Welcome />
      <About />
      <Footer />
    </>
  )
}

export default App;

import { useEffect, useState } from 'react'
import {Navbar} from './components/navbar.jsx'
import {Hero} from './components/hero.jsx'
import {Projects} from './components/projects.jsx'
import emailjs from '@emailjs/browser';
import {Contact} from './components/contact.jsx'
import './App.css'

function App() {

  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
    emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
  }, []);

  return (
    <div className= {`app ${isLoaded ? 'loaded' : ''} `}>
   
   <Navbar/>
    <Hero/>
    <Projects/>
    <Contact/>
     <p>&copy; All rights reserved.
    </p>
    <>
   
    </>
    </div>
  )
}

export default App

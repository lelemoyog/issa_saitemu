import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import '@ionic/react/css/core.css'; // Required core CSS
import About from './components/about';
import Resume from './components/resume';
import Portfolio from './components/portfolio';
import Contact from './components/contact';


function App() {
  const [count, setCount] = useState(0)


  useEffect(() => {
    // Check if script already exists
    if (!document.querySelector("script[src='/src/assets/js/script.js']")) {
      const script = document.createElement("script");
      script.src = "/src/assets/js/script.js";
      script.async = true;
      document.body.appendChild(script);

      // Optional cleanup
      return () => {
        document.body.removeChild(script);
      };
    }
  }, []);

  return (
    <>
      {/* #ABOUT */}
      <About />

      {/* #RESUME */}
      <Resume />

      {/* #PORTFOLIO */}
      <Portfolio />

      {/* #CONTACT */}
      <Contact />
    </>

  )
}

export default App

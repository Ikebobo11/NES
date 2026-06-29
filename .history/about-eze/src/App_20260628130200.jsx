import './App.css'
import {Routes, Route, useLocation} from 'react-router-dom'
import { useEffect } from 'react'
import Home from './pages/Home';
import Contact from './pages/Contact.jsx';
import About from './pages/About.jsx';

function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, [location]);

  return null;
}

function App() {

  return (
    <>
     <ScrollToHash />
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/about' element={<About />}/>
     </Routes>
    </>
  )
}

export default App

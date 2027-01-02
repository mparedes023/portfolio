import {BrowserRouter,Routes,Route} from 'react-router-dom';
import './App.css';
// components
import Navbar from './components/Navbar';

// pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Work from './pages/Work';
function App() {

  return (
    <>
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/work" element={<Work />}></Route>
      <Route path="/about" element ={<About />}></Route>
      <Route path ="/contact" element={<Contact />}></Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App

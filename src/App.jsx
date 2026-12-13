import './App.css'
import { BrowserRouter as Router, Routes, Route, MemoryRouter } from 'react-router-dom'
import "@fontsource/open-sans"; // Defaults to weight 400
import "@fontsource/open-sans/400.css"; // Specify weight
import "@fontsource/open-sans/400-italic.css"; // Specify weight and style
import Home from './pages/Home'
import NavBar from './component/NavBar'
import Footer from './component/Footer'
import Faq from './pages/Faq';
import Profil from './pages/Profil';

export default function App() {

  return (
    <>
      <MemoryRouter>
        <NavBar/>
          <div style={{minHeight: '100vh'}}>
            <Routes>
              <Route path='/home' element={<Home/>}/>
              <Route path='/profil' element={<Profil/>}/>
              <Route path='/faq' element={<Faq/>}/>
            </Routes>
          </div>
        <Footer/>
      </MemoryRouter>
    </>
  )
}

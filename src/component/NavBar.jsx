import { useEffect, useState } from 'react';
import { Button } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useNavigate } from 'react-router-dom';
import Logo from "../assets/Logo.svg"
import OrderM from './OrderM';


export default function NavBar(){
    const navigate = useNavigate()
    const [shadow, setShadow] = useState('')
    const [P1Value, setP1Value] = useState('active')
    const [P2Value, setP2Value] = useState('')
    const [P3Value, setP3Value] = useState('')
    const [bgButton, setBgButton] = useState('bg-white')
    const [tColor, setTColor] = useState('text-primary')
    
    const [expand, setExpand] = useState(false)
    const [icon, setIcon] = useState('M6 12.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m-4-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5m0-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5m0-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5')
    const [shadows, setShadows] = useState('')

    useEffect(() => {
      const handleScroll = () => {
          if (window.pageYOffset === 0) {
            setShadow('')
        } else {
            setShadow('shadow-sm')
        }
      }
      const handleWidth = () => {
        if (window.innerWidth > 991) {
            setShadows('')
            setExpand(false)
            setBgButton('bg-white')
            setTColor('text-primary')
            setIcon('M6 12.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m-4-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5m0-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5m0-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5')
        }
      }

    window.addEventListener('scroll', handleScroll)
    window.addEventListener('resize', handleWidth);


    // Clean up the event listener when the component unmounts
    return () => {
    window.removeEventListener('scroll', handleScroll);
    window.removeEventListener('resize', handleWidth);
    }}, []) // Empty dependency array ensures this runs once on mount

    const Page1 = () => {
        setP1Value('active')
        setP2Value('')
        setP3Value('')
        navigate('/home')
        window.scrollTo({top: 0})
        setExpand(false)
        setIcon('M6 12.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m-4-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5m0-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5m0-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5')
        setShadows('')
        setBgButton('bg-white')
        setTColor('text-primary')
    }
    const Page2 = () => {
        setP1Value('')
        setP2Value('active')
        setP3Value('')
        navigate('/profil')
        window.scrollTo({top: 0})
        setExpand(false)
        setIcon('M6 12.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m-4-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5m0-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5m0-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5')
        setShadows('')
        setBgButton('bg-white')
        setTColor('text-primary')
    }
    const Page3 = () => {
        setP1Value('')
        setP2Value('')
        setP3Value('active')
        navigate('/faq')
        window.scrollTo({top: 0})
        setExpand(false)
        setIcon('M6 12.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m-4-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5m0-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5m0-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5')
        setShadows('')
        setBgButton('bg-white')
        setTColor('text-primary')
    }

    const Toggle = () => {
        if (expand === false){
            setExpand(true)
            setIcon('M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z')
            setShadows('shadow-sm')
            setBgButton('bg-primary')
            setTColor('text-white')
        } else {
            setExpand(false)
            setIcon('M6 12.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m-4-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5m0-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5m0-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5')
            setShadows('')
            setBgButton('bg-white')
            setTColor('text-primary')
        }

    }

    return(
        <>

        <Navbar className={`${shadow} ${shadows}`} style={{ transitionDuration: '0.2s' }} expanded={expand} expand="lg" bg="white" data-bs-theme="light" fixed="top">
            <Container>
                <Navbar.Brand className='icon-link icon-link-hover fs-5 fw-bold text-primary ms-1' style={{cursor:'pointer'}} onClick={() => Page1()}>
                    <img src={Logo} alt="Logo" width="55" height="55" className='pe-2 bi' style={{ fontSize:'4rem' }} viewBox="0 0 16 16"/>
                    <span className='bi'>Embun Lawu Solo</span>
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" className={`text-primary border-primary ${bgButton}`} onClick={() => Toggle()}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className={`bi bi-justify-right ${tColor}`} viewBox="0 0 16 16">
                        <path fillRule="evenodd" d={`${icon}`}/>
                    </svg>
                </Navbar.Toggle>
                <Navbar.Collapse className='p-2' id="basic-navbar-nav">
                    <Nav className="me-auto px-3 fw-semibold justify-content-end nav nav-underline" style={{ width: "100%" }}>
                        <Nav.Link className={`text-primary fst-italic ${P1Value}`} onClick={() => Page1()}>Beranda</Nav.Link>
                        <Nav.Link className={`text-primary fst-italic ${P2Value}`} onClick={() => Page2()}>Profil</Nav.Link>
                        <Nav.Link className={`text-primary fst-italic ${P3Value}`} onClick={() => Page3()}>FAQ</Nav.Link>
                        <OrderM model1='d-none' model2='d-block' model3='d-none' hide={false}/>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>

        </>
    )
}
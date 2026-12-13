import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Navbar } from 'react-bootstrap';
import Iframe from 'react-iframe';
import OrderM from './OrderM';
import FilteringP from './FilteringP';

export default function Footer(){
    const time = new Date()
    const year = time.getFullYear()

    return(
        <>
        <Navbar expand="lg" bg="dark" data-bs-theme="dark">
            <Container className='text-light d-block'>
                <Row className='bottom-0 w-100 p-3 text-white' xs={1} sm={2} md={3}>
                    <Col>
                        <div className='fw-bold fs-4 mb-3'>Lainnya</div>
                        <p><a className="text-decoration-none text-white text-body-secondary" href="https://youtu.be/2Fbw-00OhfU" target='_blank'>Video Profil</a></p>
                        <OrderM model1='d-none' model2='d-none' model3='d-block' hide={true}/>
                        <FilteringP model1='d-none' model2='d-block'/>
                    </Col>
                    <Col>
                        <div className='fw-bold fs-4 mb-3'>Kontak</div>
                        <p><a className="text-decoration-none text-white text-body-secondary" href="https://wa.me/082224001140" target='_blank'>WhatsApp</a></p>
                        <p><a className="text-decoration-none text-white text-body-secondary" href="mailto:depotembunlawusolo@gmail.com">E-mail</a></p>
                    </Col>
                    <Col>
                        <div className='fw-bold fs-4 mb-3'>Lokasi</div>
                        <Iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d988.7965021425371!2d110.7787722!3d-7.5546867!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a154a9cf7e633%3A0x31c69ae1c568ffea!2sAir%20minum%20isi%20ulang%20EMBUN%20LAWU%20.!5e0!3m2!1sid!2sid!4v1753374750275!5m2!1sid!2sid" className=' rounded-3' width="250" height="150" style="border:0;" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>
                    </Col>
                </Row>
                <Row className=' text-center opacity-50 pt-5'>
                    <p>© Copyright {year} - Embun Lawu Solo. All Rights Reserved.</p>
                </Row>
            </Container>
        </Navbar>

        </>
    )
}
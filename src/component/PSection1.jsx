import { Col, Container, Image, Row } from 'react-bootstrap';
import logoW from "../assets/LogoWhite.svg"
import ProdukHead from '../assets/produkhead.svg';

export default function PSection1 (){
    return (
        <>
            <div style={{ minHeight:'650px', paddingTop:160, paddingBottom: 180, backgroundImage: `url(${ProdukHead})`, backgroundRepeat:'no-repeat', backgroundPosition: 'center', backgroundAttachment: 'fixed', backgroundSize: 'cover' }}>
                <Container>
                    <Row className='p-3 d-flex align-items-center justify-content-center'>
                        <Image src={logoW} style={{ width:220 }} className="img-fluid " alt="Front Image"/>
                    </Row>
                    <Row>
                        <p className=' lead text-center text-white fw-bold fs-4'>
                            Kami menyediakan layanan air minum isi ulang galon yang ter-uji untuk menghadirkan kesegaran, kemurnian, dan kesehatan bagi setiap keluarga dan bisnis.
                        </p>
                    </Row>
                </Container>
            </div>
        </>
    )
}
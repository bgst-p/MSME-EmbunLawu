import { Col, Container, Image, Row } from 'react-bootstrap';
import PP1 from "../assets/pprofile1.svg"
import PP2 from "../assets/pprofile2.svg"
import PP3 from "../assets/pprofile3.svg"

export default function PSection2 (){
    return(
        <>
            <Container className=' px-3' style={{ textAlign:'justify' }}>
                <Row className=' py-5' style={{ marginTop:150 }} xs={1} sm={1} md={1} lg={2}>
                    <Col className='p-3 d-flex align-items-center justify-content-center' lg={{ order: 2 }}>
                        <Image src={PP1} style={{ width:300 }} className="img-fluid rounded-5 shadow-lg" alt="Front Image"/>
                    </Col>
                    <Col lg={{ order: 1 }}>
                        <p className=' lead'>
                            Berlokasi di Karangasem (RT3 RW2) Laweyan-Surakarta, Embun Lawu Solo sudah ber-operasi sejak tahun 2019. Perjalanan bisnis kami dimulai dengan satu visi sederhana, yaitu <span className=' fw-bold'>memastikan akses mudah terhadap air minum dengan kemurnian berkualitas tertinggi</span>. <br /><br /> Embun Lawu Solo memiliki beragam pelanggan setia, mulai dari rumahan hingga warung dan rumah makan, dengan jumlah pesanan rata-rata 50 galon perhari.
                        </p>
                    </Col>
                </Row>
                <Row className=' py-5' style={{ marginTop:50 }} xs={1} sm={1} md={1} lg={2}>
                    <Col className='p-3 d-flex align-items-center justify-content-center'>
                        <Image src={PP2} style={{ width:300}} className="img-fluid rounded-5 shadow-lg" alt="Front Image"/>
                    </Col>
                    <Col>
                        <p className=' lead'>
                            Kami memahami bahwa Air adalah sumber kehidupan, dan kualitasnya memengaruhi kesejahteraan masyarakat sehari-hari, oleh karena itu, air yang kami pasarkan bersumber dari mata air alami <span className=' fw-bold'>Gunung Lawu</span> yang dijaga kelestariannya. <br /><br />Proses penyaringan kami menggunakan teknologi ter-standarisasi untuk menghilangkan mikroorganisme, sedimen, dan zat berbahaya lainnya, menghasilkan air yang murni dan berstandar pH seimbang.
                        </p>
                    </Col>
                </Row>
                <Row className=' py-5' style={{ marginTop:50 }} xs={1} sm={1} md={1} lg={2}>
                    <Col className='p-3 d-flex align-items-center justify-content-center' lg={{ order: 2 }}>
                        <Image src={PP3} style={{ width:300 }} className="img-fluid rounded-5 shadow-lg" alt="Front Image" rounded/>
                    </Col>
                    <Col lg={{ order: 1 }}>
                        <p className=' lead'>
                            Embun Lawu Solo selalu memastikan kesehatan mesin depot serta rutin melakukan pengecekan kejernihan air agar selalu higienis ke tangan konsumen, air hasil sulingan juga dilakukan pengujian di Dinas Kesehatan (UPT Laboratorium Kesehatan) Kota Surakarta.<br /><br /> <span className=' fw-bold'>Pihak dinkes sudah mengeluarkan surat pengujian dengan hasil uji lab air yang terfilter aman untuk dikonsumsi</span>.
                        </p>
                    </Col>
                </Row>
            </Container>
        </>
    )
}
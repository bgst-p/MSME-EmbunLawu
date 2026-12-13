import { Button, Col, Container, Image, Row } from "react-bootstrap";
import Wdrop from '../assets/Wdrop.svg'
import Filter from '../assets/filter.svg'
import Silika from '../assets/silika.svg'
import Carbon from '../assets/carbon.svg'
import Ultraviolet from '../assets/ultraviolet.svg'
import MesinRO from '../assets/mesin-ro.svg'
import HSubSect from "./HSubSect"

export default function HSection3 (){
    return(
        <>
        <div style={{minHeight:'760px', paddingTop:'180px', backgroundColor:'#E9ECEF'}}>
            <Container>
                <Row className="pb-5" xs={1} sm={1} md={1} lg={2}>
                    <Col className="d-flex flex-column text-center justify-content-center align-items-center pb-3" xs={12} sm={12} md={3} lg={3}>
                        <Image className="mx-5" src={Wdrop} width={150}/>
                    </Col>
                    <Col className=" text-center" xs={"auto"} sm={"auto"} md={9} lg={9}>
                        <h1 className="opacity-75 text-md-start px-3 pt-2" style={{fontSize:'2.5rem', fontWeight:'600'}}>Teknologi Filter Modern Disesuaikan Dengan Standar yang Telah Ditetapkan</h1>
                    </Col>
                </Row>
                <div className=" border-4 border-primary rounded-5" style={{ borderStyle:'dashed' }}>
                    <HSubSect picture={Filter} add='dashed' text='7 Polypropylene Cartridge' desc='Menyaring atau memfilter air dari kandungan lumpur, pasir, dan tanah.'/>
                    <HSubSect picture={Silika} add='dashed' text='Tabung Pasir Silika' desc='Menghilangkan kandungan partikel kecil dan sedimen pada air.'/>
                    <HSubSect picture={Carbon} add='dashed' text='Tabung Karbon Aktif' desc='Menyerap bau, warna, klorin atau mineral lain dan membuat rasa segar pada air.'/>
                    <HSubSect picture={Ultraviolet} add='dashed' text='2 Tabung Sinar Ultraviolet' desc='Membunuh kuman dengan efektif hingga 99 persen, menjadikan air minuman yang bebas kuman.'/>
                    <HSubSect picture={MesinRO} add='' text='Mesin RO (75 GPD)' desc='Menghilangkan berbagai kontaminan dan partikel, sehingga menghasilkan air dengan tingkat kemurnian yang sangat tinggi.'/>
                </div>
            </Container>
        </div>
        </>
    )
}
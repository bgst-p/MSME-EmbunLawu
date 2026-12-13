import { Button, Col, Container, Image, Row } from "react-bootstrap";
import Mineral from '../assets/mineral.svg'
import RO from '../assets/ro.svg'
import Egalon from '../assets/egalon.svg'
import FilteringP from "./FilteringP";

export default function HSection4() {

    return(
        <>
        <div style={{minHeight:'720px', paddingTop:'200px', marginBottom:'50px', backgroundImage:'linear-gradient(180deg, #E9ECEF, white)'}}>
            <Container>
                <Row className="pb-5" xs={1} sm={1} md={1} lg={2}>
                    <Col className="d-flex flex-column text-center justify-content-center align-items-center" xs={12} sm={12} md={3} lg={3}>
                        <Image className="mx-5" src={Egalon} width={170}/>
                    </Col>
                    <Col className=" text-center " xs={"auto"} sm={"auto"} md={9} lg={9}>
                        <h1 className="opacity-75 text-md-start px-4 pt-2" style={{fontSize:'2.5rem', fontWeight:'600'}}>Produk Air Mineral Hasil Filterisasi Embun Lawu Solo</h1>
                    </Col>
                </Row>
                <Row className=" pt-5 px-4 mx-1 text-center rounded-5 border border-primary" xs={1} sm={1} md={1} lg={2}>
                    <Col className=" px-1 px-sm-5 px-md-5 px-lg-5 my-3 pb-4 pb-lg-0" id="separator" style={{color: '#800080'}}>
                        <Image src={Mineral} width={200} fluid className=" bg-white shadow rounded-circle border border-primary"/>
                        <h1 className="fw-bold mt-2" style={{fontSize:'2.5rem'}}>Mineral</h1>
                        <div className=" text-start fst-italic fw-bold opacity-75">
                            <ul className=" pt-3" style={{ listStyleType: 'circle' }}>
                                <li>
                                    Higienis dengan 4 jenis filter
                                    (Polypropylene Cartridge, Pasir Silika, Karbon Aktif, dan Tabung UV).
                                </li>
                                <li>
                                    PH 7,0 (aman diminum)
                                </li>
                                <li>
                                    Harga lebih ekonomis
                                </li>
                            </ul>
                        </div>
                        {/* color : #800080 */}
                    </Col>
                    <Col className=" px-1 px-sm-5 px-md-5 px-lg-5 my-3 pb-4 pb-lg-0" id="separator2" style={{color: '#cb0000'}}>
                        <Image src={RO} width={200} fluid className=" bg-white shadow rounded-circle border border-primary"/>
                        <h1 className="fw-bold mt-2" style={{fontSize:'2.1rem'}}>Mineral RO</h1>
                        <div className=" text-start fst-italic fw-bold opacity-75">
                            <ul className=" pt-3" style={{ listStyleType: 'circle' }}>
                                <li>
                                    Higienis dengan 5 jenis filter
                                    (Polypropylene Cartridge, Pasir Silika, Karbon Aktif, Tabung UV, dan Mesin RO).
                                </li>
                                <li>
                                    PH 5,5 (bebas kontaminan)
                                </li>
                                <li>
                                    Lebih sehat untuk dikonsumsi
                                </li>
                            </ul>
                        </div>
                        {/* color: #cb0000 */}
                    </Col>
                    <FilteringP model1='d-block' model2='d-none'/>
                </Row>
            </Container>
        </div>
        </>
    )
}
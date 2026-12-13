import { Button, Col, Container, Image, Row } from "react-bootstrap";
import Head from "../assets/head.svg"
import HeadM from "../assets/headm.svg"
import OrderM from "./OrderM";

export default function HSection1 (){
    return(
        <>
        <div style={{ minHeight:'650px', marginTop:100 }}>
            <Container>
                <Row className='p-3 text-black text-center' xs={1} sm={1} md={1} lg={2}>
                    <Col lg={{ order: 2 }}>
                        <div className="h-100 d-flex align-items-center justify-content-center">
                            <Image src={Head} width={500} className=" d-none d-sm-none d-md-none d-lg-block img-fluid " alt="Front Image" />
                            <Image src={HeadM} width={420} className=" d-block d-sm-block d-md-block d-lg-none img-fluid " alt="Front Image" />
                        </div>
                    </Col>
                    <Col className=" text-lg-start pt-0 pt-lg-5" lg={{ order: 1 }}>
                        {/* --------------------------------------------- */}
                        <div className="d-none d-sm-none d-md-block d-lg-block">
                            <h1 className="fw-bold text-primary" style={{fontSize:'3.8rem'}}>
                                <span className="fw-bold text-black opacity-50 fst-italic fs-3">Depot Air Minum</span><br />
                                Embun Lawu Solo
                            </h1>
                            <blockquote className="blockquote text-body-secondary mt-4">
                                <p>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className="bi bi-quote opacity-50" viewBox="0 0 16 16">
                                        <path d="M12 12a1 1 0 0 0 1-1V8.558a1 1 0 0 0-1-1h-1.388q0-.527.062-1.054.093-.558.31-.992t.559-.683q.34-.279.868-.279V3q-.868 0-1.52.372a3.3 3.3 0 0 0-1.085.992 4.9 4.9 0 0 0-.62 1.458A7.7 7.7 0 0 0 9 7.558V11a1 1 0 0 0 1 1zm-6 0a1 1 0 0 0 1-1V8.558a1 1 0 0 0-1-1H4.612q0-.527.062-1.054.094-.558.31-.992.217-.434.559-.683.34-.279.868-.279V3q-.868 0-1.52.372a3.3 3.3 0 0 0-1.085.992 4.9 4.9 0 0 0-.62 1.458A7.7 7.7 0 0 0 3 7.558V11a1 1 0 0 0 1 1z"/>
                                    </svg>
                                    Air mineral murni berkualitas diambil langsung dari sumber mata air Gunung Lawu yang telah melalui proses filtrasi dan teruji sesuai standar kesehatan sehingga aman diminum.
                                </p>
                            </blockquote>
                        </div>
                        {/* --------------------------------------------- */}
                        <div className="d-block d-sm-block d-md-none d-lg-none">
                            <h1 className="fw-bold text-primary" style={{fontSize:'2.5rem'}}>
                                <span className="fw-bold text-black opacity-50 fst-italic fs-3">Depot Air Minum</span><br />
                                Embun Lawu Solo
                            </h1>
                            <blockquote className="blockquote text-body-secondary fs-6 mt-3">
                                <p>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className="bi bi-quote opacity-50" viewBox="0 0 16 16">
                                        <path d="M12 12a1 1 0 0 0 1-1V8.558a1 1 0 0 0-1-1h-1.388q0-.527.062-1.054.093-.558.31-.992t.559-.683q.34-.279.868-.279V3q-.868 0-1.52.372a3.3 3.3 0 0 0-1.085.992 4.9 4.9 0 0 0-.62 1.458A7.7 7.7 0 0 0 9 7.558V11a1 1 0 0 0 1 1zm-6 0a1 1 0 0 0 1-1V8.558a1 1 0 0 0-1-1H4.612q0-.527.062-1.054.094-.558.31-.992.217-.434.559-.683.34-.279.868-.279V3q-.868 0-1.52.372a3.3 3.3 0 0 0-1.085.992 4.9 4.9 0 0 0-.62 1.458A7.7 7.7 0 0 0 3 7.558V11a1 1 0 0 0 1 1z"/>
                                    </svg>
                                    Air mineral murni berkualitas diambil langsung dari sumber mata air Gunung Lawu yang telah melalui proses filtrasi dan teruji sesuai standar kesehatan sehingga aman diminum.
                                </p>
                            </blockquote>
                        </div>
                        {/* --------------------------------------------- */}
                        <div className=" w-100 d-flex justify-content-center justify-content-lg-start">
                            <OrderM model1='d-block' model2='d-none' model3='d-none' hide={false}/>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
        </>
    )
}
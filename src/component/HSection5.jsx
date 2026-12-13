import { Button, Col, Container, Row } from "react-bootstrap";

export default function HSection5 () {
    return(
        <>
        <div style={{minHeight:'780px', backgroundColor:'white'}}>
            <Container>
                <Row className="text-center" style={{paddingTop:'280px'}}>
                    <Col>
                    <h1 className="mx-4 opacity-75" style={{fontSize:'2.5rem', fontWeight:'600'}}>Mari Mulai Mengkonsumsi Air Bersih Demi Masa Depan yang Lebih Sehat</h1>
                    <br />
                    <a href="#" className=" w-100 justify-content-center">
                        <Button className="text-center fw-bold px-5 rounded-pill" style={{fontSize:'1.3rem'}}>
                            Mulai Sekarang
                        </Button>
                    </a>
                    </Col>
                </Row>
            </Container>
        </div>
        </>
    )
}
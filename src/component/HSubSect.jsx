import { Col, Image, Row } from "react-bootstrap"

export default function HSubSectR(props) {
    const { picture, text, desc, add } = props

    return(
        <>
        <Row className="mx-2 py-5 py-lg-3 text-center border-4 border-primary" style={{ borderBottom: `${add}` }} xs={1} sm={1} md={1} lg={2}>
            <Col className="d-flex flex-column justify-content-center align-items-center" lg={4}>
                <Image src={picture} width={250} fluid />
            </Col>
            <Col style={{minHeight:'100px'}} className="px-2 px-sm-5 mt-3 d-flex rounded-5 flex-column justify-content-center text-lg-start" lg={8}>
                <h1 className=" text-primary fw-bold" style={{ fontSize:'2.0rem' }}>{text}</h1>
                <p className=" text-body-secondary fst-italic" style={{ fontSize: '1.5rem' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className="bi bi-quote opacity-50" viewBox="0 0 16 16">
                        <path d="M12 12a1 1 0 0 0 1-1V8.558a1 1 0 0 0-1-1h-1.388q0-.527.062-1.054.093-.558.31-.992t.559-.683q.34-.279.868-.279V3q-.868 0-1.52.372a3.3 3.3 0 0 0-1.085.992 4.9 4.9 0 0 0-.62 1.458A7.7 7.7 0 0 0 9 7.558V11a1 1 0 0 0 1 1zm-6 0a1 1 0 0 0 1-1V8.558a1 1 0 0 0-1-1H4.612q0-.527.062-1.054.094-.558.31-.992.217-.434.559-.683.34-.279.868-.279V3q-.868 0-1.52.372a3.3 3.3 0 0 0-1.085.992 4.9 4.9 0 0 0-.62 1.458A7.7 7.7 0 0 0 3 7.558V11a1 1 0 0 0 1 1z"/>
                    </svg>
                    {desc}
                </p>
            </Col>
        </Row>
        </>
    )
}
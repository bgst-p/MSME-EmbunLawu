import { Col, Container, Image, Row } from 'react-bootstrap';
import Iframe from 'react-iframe';

export default function PSection3 () {
    return(
        <>
            <Container className=' px-3'>
                <Row style={{ minHeight:'150px', marginTop:50, marginBottom:50 }}>
                    <Iframe src="https://www.youtube.com/embed/2Fbw-00OhfU?si=jRZtWu55ggwmZ4IS" className=' rounded-5' height="500" style="border:0;" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" loading="lazy" referrerPolicy="strict-origin-when-cross-origin"/>
                </Row>
            </Container>
        </>
    )
}
import { Card, Image } from "react-bootstrap";

export default function HSubCard(props){
    const {image, title, text} = props

    return(
        <>
        <Card className="bg-white rounded-2 shadow" style={{ minWidth: '18rem', minHeight:'14rem' }} border="primary">
            <Card.Body>
                <Image src={image} width={70} className="bg-white border border-primary" style={{transform: 'translateY(-45px)'}} roundedCircle />
                <Card.Title className="fw-bold text-primary fs-4">{title}</Card.Title>
                <Card.Text className="text-body-secondary fs-6">
                    {text}
                </Card.Text>
            </Card.Body>
        </Card>
        </>
    )
}
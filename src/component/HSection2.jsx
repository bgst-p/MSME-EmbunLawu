import { Card, Col, Container, Row, Image } from "react-bootstrap";
import Filter from "../assets/filterchange.svg"
import Gunung from "../assets/gunung.svg"
import Sertifikat from "../assets/sertifikasi.svg"
import HSubCard from "./HSubCard";

export default function HSection2 (){
    return(
        <>
        <div style={{minHeight:'720px', backgroundImage:'linear-gradient(180deg, white, #E9ECEF)'}}>
            <Container>
                <Row className="text-center py-5">
                    <Col style={{paddingTop:'100px'}}>
                        <h1 className="mx-4 opacity-75" style={{fontSize:'2.5rem', fontWeight:'600'}}>Kami Menjaga Kebersihan Agar Tetap Higienis Sampai ke Tangan Konsumen</h1>
                    </Col>
                </Row>
                <Row className='p-3 text-black text-center d-flex justify-content-evenly' xs={1} sm={1} md={2} lg={2} xl={3}>
                    <Col className="my-4">
                        <HSubCard image={Sertifikat} title='Kualitas Ter-Uji' text='Hasil filter teruji oleh Dinas Kesehatan Kota Surakarta dan resmi mendapat ijin usaha sebagai depot air minum.'/>  
                    </Col>
                    <Col className="my-4">
                        <HSubCard image={Gunung} title='Sumber Air' text='Air yang digunakan berasal dari mata air Gunung Lawu (Kemuning) dan terjamin kemurniannya.'/>  
                    </Col>
                    <Col className="my-4">
                        <HSubCard image={Filter} title='Kebersihan Filter' text='Penggantian filter dilakukan secara rutin sesuai prosedur demi menjaga kualitas air tetap bersih dan aman diminum.'/>  
                    </Col>
                </Row>
            </Container>
        </div>
        </>
    )
}
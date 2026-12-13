import { Accordion, Container } from "react-bootstrap";

export default function Faq (){
    return(
        <>
        <div style={{ minHeight:'650px', marginTop:120, marginBottom:50 }}>
            <Container className=" text-center">
                <h1 className=" fs-2 fw-bold text-primary">Pertanyaan yang sering ditanyakan..</h1>
                <blockquote className="blockquote text-body-secondary mb-5">
                    <p>
                        (Frequently Asked Questions)
                    </p>
                </blockquote>

                <Accordion>
                    <Accordion.Item eventKey="0">
                        <Accordion.Header>Apa itu Embun Lawu Solo?</Accordion.Header>
                        <Accordion.Body id="accordion" >
                            Depot Embun Lawu Solo merupakan tempat pengisian ulang air mineral ter-filter menggunakan media penampung atau wadah berupa galon.
                        </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="1">
                        <Accordion.Header>Darimana air sulingan berasal?</Accordion.Header>
                        <Accordion.Body id="accordion">
                            Air diambil langsung dari mata air lereng Gunung Lawu yang berada di daerah Kemuning.
                        </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="2">
                        <Accordion.Header>Bagaimana cara memesan air sulingan di depot Embun Lawu?</Accordion.Header>
                        <Accordion.Body id="accordion">
                            Pemesanan dapat dilakukan baik melalui chat WhatsApp, maupun datang langsung ke depot, perlu diperhatikan untuk menyiapkan wadah berupa galon, atau dapat membeli wadah galon di depot.
                        </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="3">
                        <Accordion.Header>Jam berapa dan hari apa saja depot Embun Lawu buka?</Accordion.Header>
                        <Accordion.Body id="accordion">
                            Jam operasional mulai jam 8 pagi hingga 9 malam, buka setiap hari kecuali hari besar.
                        </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="4">
                        <Accordion.Header>Apa bedanya air sulingan Mineral dengan Mineral RO?</Accordion.Header>
                        <Accordion.Body id="accordion">
                            Air sulingan mineral menggunakan 4 jenis filter, yaitu Polypropylene, Pasir Silika, Karbon Aktif, dan Tabung Sinar UV, sedangkan RO juga menggunakan 4 filter tadi pada tahap proses 1, bedanya pada tahap 2 air dialirkan ke mesin RO sehingga filter yang digunakan sulingan RO menggunakan 5 jenis filter secara keseluruhan.
                            <br /><br />
                            Air hasil filter RO umumnya bersifat sedikit asam karena memiliki pH yang lebih rendah (-+5,5) daripada air hasil filter biasa atau air baku aslinya (-+7,5).
                            <br /><br />
                            Air hasil filter mineral biasa bagus untuk menghilangkan partikel dan memperbaiki rasa serta bau, tetapi tidak dapat menjamin kemurnian dari kontaminan berbahaya seperti logam berat atau bakteri.
                            <br /><br />
                            Namun, Embun Lawu mengambil air dari sumber mata air Gunung Lawu yang terjamin bersih karena telah melewati uji lab Dinas Kesehatan Kota Surakarta, sehingga hasil filter mineral biasa juga aman diminum.
                            <br /><br />
                            Air reverse osmosis menghasilkan air yang paling murni dan aman dari kontaminan berbahaya, meskipun kandungan mineralnya menjadi sangat sedikit yang diakibatkan oleh prosesnya, hal ini tidak menjadi masalah besar selama Kita memiliki pola makan yang sehat dan seimbang. Kekurangan mineral dari air dapat dengan mudah digantikan dari makanan (karna sumber mineral dari makanan jauh lebih besar dari air mineral itu sendiri).
                        </Accordion.Body>
                    </Accordion.Item>
                </Accordion>
            </Container>
        </div>
        </>
    )
}
import { useEffect, useState } from 'react';
import { Image, ModalBody, ModalDialog } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Tahap from "../assets/tahap-proses-filter.svg"

export default function FilteringP(props){
    const { model1, model2 } = props

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    return (
        <>
        <div className={`${model1} w-100 justify-content-center`} onClick={handleShow}>
            <Button className="text-center fw-bold px-5 py-2 my-2 rounded-pill" style={{fontSize:'1.3rem'}}>
                Lihat Skema Penyaringan &#10095;
            </Button>
        </div>

        <p><a className={`${model2} text-decoration-none text-white text-body-secondary`} style={{cursor:'pointer'}} onClick={handleShow}>Lihat Proses Penyaringan</a></p>

        <Modal show={show} onHide={handleClose} scrollable centered>
            <Modal.Header closeButton>
                <Modal.Title className='fst-italic opacity-75 fs-6'>
                    Scrollable*
                </Modal.Title>
            </Modal.Header>
            <ModalBody>
                <Image src={Tahap} width={500} className="img-fluid" alt="Front Image" />
            </ModalBody>
        </Modal>
        </>
    )
}
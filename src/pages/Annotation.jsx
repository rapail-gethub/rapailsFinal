import React, { useEffect, useState } from 'react'
import AnnotationTable from '../components/AnnotationTable'
import AnnotationModal from '../components/AnnotationModal'
import {Breadcrumb, Row, Col, Button} from "react-bootstrap";
import axios from "axios"


const Annotation = () => {
  const [show, setShow] = useState(false);
     // 1. state for the Annotation date
     const[listOfAnnotation, setlistOfAnnotation] = useState([])
    //2. Api call to the back (get) request
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
  
    useEffect(()=>{
    axios.get("http://localhost:3005/api/Annotation").then((response)=>{
      console.log(response)
      setlistOfAnnotation(response.data)
    })
  }, [])

  return (
    <div className='mb-3 mx-3'>
       <Breadcrumb>
       {/* <Breadcrumb.Item href = "#">Home</Breadcrumb.Item> */}
        <Breadcrumb.Item Active>Schedule</Breadcrumb.Item>
       </Breadcrumb>
       <div className='mb-1'>
        <h1>list Of Annotation</h1>
       </div>
       <Row>
        <Col md={{span: 4, offset: 8}}>
        <div className="d-grind mb-1">
          <Button variant='success' onClick={() => handleShow()}>Add Annotation</Button>
        </div>    
        </Col>
       </Row>
       <AnnotationTable data={listOfAnnotation}/>
       <AnnotationModal show={show} handleClose={handleClose}/>
    </div>
  )
}

export default Annotation
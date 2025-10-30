import React from 'react'
import Table from 'react-bootstrap/Table';
//import { data } from 'react-router';

const AnnotationTable = ({data}) => {
  return (
    <div>
      <Table responsive= "sm">
      <thead>
        <tr>
          <th>content</th>
          
        </tr>
      </thead>
      <tbody>
        {data.map((key, annotation) =>{
          <tr key={key}>
           <td>{key + 1}</td>
           <td>{annotation.content}</td>
          
         </tr>
        })}
      </tbody>
    </Table>
    </div>
  )
}

export default AnnotationTable

import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { toast } from 'react-toastify';
import { useEffect } from 'react';
import { addProductAPI } from '../services/allAPI';



function Add() {

const [productDetails,setProductDetails]=useState({productname: "", description:"", price:"", category:"", createdBy:""})
console.log(productDetails);


    const [preview,setPreview]=useState("https://www.svgrepo.com/show/447637/file-upload.svg")


    
       
  
    const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);



  const handleUpload=async()=>{
    const {productname, description, price, category, createdBy}=productDetails
    if(productname && description && price && category && createdBy){

      const reqBody =new FormData()

    
      reqBody.append("productname",productname)
      reqBody.append("description",description)
      reqBody.append("price",price)
      reqBody.append("category",category)
      reqBody.append(" createdBy", createdBy)
      console.log(reqBody);
      

      const token = sessionStorage.getItem("token")
        if (token) {
                const reqHeader = {
                    "content-type": "multipart/form-data",
                    "authorization": `Bearer ${token}`
                }
                try {
                    const result = await addProductAPI(reqBody, reqHeader)
                    console.log(result);

                    if (result.status == 200) {
                        handleClose()
                        toast.success("Product added succesfully")
                        setPreview("https://www.svgrepo.com/show/447637/file-upload.svg")
                        setAddResponse(result.data)
                    }
                    else if (result.status == 403) {
                        toast.error(result.response.data)
                    }


                }
                catch (err) {
                    console.log(err);

                }
            }



        }
        else {
            toast.warning("Please fill the form !!!")
        }

  }


  return (
    <>
      <Button variant="primary" onClick={handleShow}>
                Add New Product
            </Button>

            <Modal
                show={show}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
            >
                <Modal.Header closeButton>
                    <Modal.Title>Add New Product</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className='row'>
                       
                        <div>
                            <input onChange={(e) => setProductDetails({ ...productDetails, productname: e.target.value })} placeholder='Product Name' className='form-control mt-2' type="text" name="" id="" />
                            <input onChange={(e) => setProductDetails({ ...productDetails, description: e.target.value })} placeholder='Description' className='form-control mt-2' type="text" name="" id="" />
                            <input onChange={(e) => setProductDetails({ ...productDetails, price: e.target.value })} placeholder='Price' className='form-control mt-2' type="text" name="" id="" />
                            <input onChange={(e) => setProductDetails({ ...productDetails, category: e.target.value })} placeholder='Category' className='form-control mt-2' type="text" name="" id="" />
                            <input onChange={(e) => setProductDetails({ ...productDetails, createdBy: e.target.value })} placeholder='CreatedBy' className='form-control mt-2' type="text" name="" id="" />
                         
                        </div>
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button onClick={handleUpload} variant="primary">Add</Button>
                </Modal.Footer>
            </Modal>
    </>
  )
}

export default Add
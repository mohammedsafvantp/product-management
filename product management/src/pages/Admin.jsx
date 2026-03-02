import React, { useState } from 'react'
import Add from '../components/Add'
import ProductCard from '../components/ProductCard'


function Admin() {
  const [productDetails, setProductDetails] = useState([])
  console.log(productDetails);

  return (
    <>
     <div className='container'>
        <div className='my-5'>
          <div className='d-flex justify-content-around'>
            <h1>Welcome Admin</h1>
          </div>

          <div className='d-flex justify-content-around'>
            <div className='text-center mt-5'> <Add/></div>
            <div><a href='/view-all-product'><button className='btn btn-primary mt-5'>View All Products</button></a>
       
            </div>
            </div>

          <div className='mt-4'> <ProductCard productDetails={productDetails} /></div>



        </div>

      </div>
    </>
  )
}

export default Admin
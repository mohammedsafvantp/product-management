import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Landing() {
    const navigate = useNavigate()

  // const { loginResponse } = useContext(loginResponseContext)

  useEffect(() => {
    navigate('/')
    

  }, [])
  return (
    <>
    <div className='container'>
        <div className='row my-5'>
          <div className="col-lg-7">
            <h1 className='mt-5'>Product Management System</h1>
            <p className='mb-5'>A product management system (PMS) is a strategic, end-to-end framework or software platform used to manage a product's entire lifecycle, from concept to launch and optimization</p>
            <div className='text-center'>

              {
                sessionStorage.getItem("token") ?
                  <>
                    <Link to='/admin'> <button className='btn btn-primary me-5 mt-3'>Explore</button></Link>
                  </>
                  :
                  <>
                    <Link to='/register'><button className='btn btn-primary mt-1 me-4'>Register</button></Link>
                    <Link to='/login'><button className='btn btn-primary me-5'>Login</button></Link> <br />
                  </>

              }

            </div>

          </div>
          <div className="col-lg-5 p-5">
            <img className='' width={"100%"} src="https://www.pushengage.com/wp-content/uploads/2020/05/Responsive-Landing-Page-Templates.png" alt="" />
          </div>
        </div>

      </div>
    </>
  )
}

export default Landing
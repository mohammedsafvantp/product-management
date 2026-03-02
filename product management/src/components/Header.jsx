import React from 'react'
import { useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useNavigate } from 'react-router-dom';
// import { loginResponseContext } from '../../ContextAPI/ContextAPI';


function Header() {
  const navigate = useNavigate()



  // const { loginResponse } = useContext(loginResponseContext)
  useEffect(() => {

  }, [])

  const logout = () => {
    sessionStorage.clear()
    navigate('/')
    // window.location.reload();

  }
  return (
    <>

    <Navbar expand="lg" className="bg-body-secondary">
        <Container>
          {
            sessionStorage.getItem('user') ?
              <Navbar.Brand href="/home">Product Management</Navbar.Brand>:
              <Navbar.Brand href="/">Product Management</Navbar.Brand>
          }
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              {
                !sessionStorage.getItem("user") &&
                <div className='d-flex justify-content-between'>
                  <Nav.Link href="/login">Login</Nav.Link>
                  <Nav.Link href="/register">Register</Nav.Link>
                </div>
              }
           
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    
    
    </>
  )
}

export default Header
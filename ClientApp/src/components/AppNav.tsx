import React, { useState } from 'react'
import { Navbar, Container, Nav, Button, Offcanvas } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'

export default function AppNav(){
  const [showMenu, setShowMenu] = useState(false)
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  function handleLogout(){
    localStorage.removeItem('token')
    localStorage.removeItem('username')
    setShowMenu(false)
    navigate('/')
  }

  return (
    <Navbar bg="light" expand="lg" sticky="top" className="shadow-sm mb-4" style={{backgroundColor: '#f8f9fa'}}>
      <Container>
        <Navbar.Brand as={Link} to="/" className="nav-brand fw-bold">
          <span style={{fontSize: '1.5rem', color: 'var(--brand-1)'}}>📚</span>
          <span className="ms-2" style={{color: 'var(--brand-1)'}}>Library</span>
          <span style={{color:'var(--brand-2)'}}>Hub</span>
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
          <Nav className="ms-auto align-items-center gap-3">
            <Nav.Link as={Link} to="/" className="fw-500">Home</Nav.Link>
            <Nav.Link as={Link} to="/books" className="fw-500">Books</Nav.Link>
            
            <div className="vr d-none d-lg-block" style={{opacity: 0.3}}></div>
            
            {token ? (
              <>
                <span className="text-muted small">Welcome!</span>
                <Button 
                  variant="danger" 
                  size="sm" 
                  onClick={handleLogout}
                  className="px-3"
                >
                  Logout
                </Button>
              </>
            ) : (
              <Link to="/auth">
                <Button 
                  variant="primary" 
                  size="sm"
                  className="px-4"
                >
                  Login / Register
                </Button>
              </Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

import React from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'
import { Link } from 'react-router'

function Navigator() {
  return (
        <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto d-flex gap-4">
            <Link to="/">Home</Link>
            <Link to="/add-dish">add Dish</Link>
            <Link to="/add-cake">add Cake</Link>
            <Link to="/order">Order</Link>
            <Link to="/orders">Orders</Link>



          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Navigator
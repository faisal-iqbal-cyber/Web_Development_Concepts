import { Nav,Navbar, Container } from "react-bootstrap"

function Header() {
  return (
  <Navbar bg="success" variant="dark" expand='lg' collapseOnSelect>
      <Container>
        <Navbar.Brand href="/"> Shopzy</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="Cart"><i className="fas fa-shopping-cart"></i>cart</Nav.Link>
            <Nav.Link href="signin"> <i className="fas fa-user"></i>SignIn</Nav.Link>
           
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header

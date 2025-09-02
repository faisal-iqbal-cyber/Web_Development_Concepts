import { Container, Row, Col } from 'react-bootstrap';

function Footer() {
  return (
    <footer className="bg-light mt-5">
      <Container>
        <Row>
          <Col className="text-center py-3">
            &copy; {new Date().getFullYear()} Shopzy. All Rights Reserved.
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;

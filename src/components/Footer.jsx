import { Container, Row, Col, Navbar } from "react-bootstrap";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";
import "../assets/css/logo.css";
const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-4 mt-5">
      <Container>
        <Row>
            <Col md={3}>
            <Navbar.Brand as={Link} to={""} className='fw-bold fs-4 logo'>E-Commerce</Navbar.Brand>
            </Col>
          <Col md={3}>
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li>Home</li>
              <li>Products</li>
              <li>Categories</li>
              <li>About Us</li>
            </ul>
          </Col>
          <Col md={3}>
            <h5>My Account</h5>
            <ul className="list-unstyled ">
              <li>Profile</li>
              <li>Orders</li>
              <li>Wishlist</li>
              <li>Cart</li>
            </ul>
          </Col>
          <Col md={3}>
            <h5>Contact</h5>
            <p>Email: supportonlineshop@eshop.com</p>
            <p>Phone: +9177378028</p>
          </Col>
        </Row>
        <hr className="bg-light" />
        <Row className="align-items-center">
          <Col md={6}>
            <p className="mb-0">
              © 2026 E-Shop. All rights reserved.
              Skill = Time × Consistency × Practice (Projects)
            </p>
          </Col>

          <Col md={6} className="text-md-end mt-2 mt-md-0">
            <FaFacebook className="me-3" />
            <FaInstagram className="me-3" />
            <FaTwitter />
          </Col>

        </Row>
        <Row className="mt-2">
          <Col className="text-center pb-4">
            <strong>
              Privacy Policy | Terms of Service
            </strong>
          </Col>
        </Row>

      </Container>
    </footer>
  );
};

export default Footer;
import { Col, Container, Row } from "react-bootstrap";
import "./../assets/css/Couponcode.css";
const CouponCode = () => {
  return (
    <Container className="coupon-banner mt-4 mb-4 bg-light p-3 border rounded-4">
      <Row className="d-flex justify-content-evenly">
        <Col md={4} className="left-parttext-start">
          <h1 className="fw-bold vfs-1 pt-1 get">Get 20% Off</h1>
          <h2 className="fw-bold">Up To 200₹* </h2>
        </Col>
        <Col md={4} className="Center">
          <Row>
            <Col>
              <h2>COUPON CODE</h2>
            </Col>
            <Col>
              <h3>ECOMMERCESAVE</h3>
            </Col>
          </Row>
        </Col>
        <Col md={4} className="right-part">
          <h2 className="precentage">%</h2>
        </Col>
      </Row>
    </Container>
  );
};

export default CouponCode;

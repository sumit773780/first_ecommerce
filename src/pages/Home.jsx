import { Container, Row, Col, Card, Button } from "react-bootstrap";
import FetchApi from "./api/FetchApi";
import Banner from "../components/Banner";
import CouponCode from "../components/CouponCode";
import CategoryBar from "../components/CategoryBar";

const Home = () => {
  return (
    <Container>
      <Row>
        <Col>
          <Banner />
        </Col>
      </Row>
      <CategoryBar />
      <Row>
        <Col>
          <CouponCode />
        </Col>
      </Row>
      <Row>
        <Col>
          <h3 className="fs-2 fw-medium">Best Sellers</h3>
          <FetchApi />
        </Col>
      </Row>
    </Container>
  );
};

export default Home;

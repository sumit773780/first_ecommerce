import { Container, Row, Col, Button, Form } from "react-bootstrap";

const ProductDetails = () => {
  return (
    <Container className="py-4">
      <Row>
        <Col md={6}>
          <img
            src="https://via.placeholder.com/400"
            className="img-fluid"
          />
        </Col>
        <Col md={6}>
          <h3>Product Name</h3>
          <h4 className="text-success">₹999</h4>

          <p>
            This is a sample product description. Static UI only.
          </p>

          <Form.Group className="mb-3">
            <Form.Label>Quantity</Form.Label>
            <Form.Control type="number" defaultValue={1} />
          </Form.Group>

          <div className="d-flex gap-2">
            <Button>Add to Cart</Button>
            <Button variant="outline-danger">Wishlist</Button>
          </div>
        </Col>
      </Row>
    </Container>

  )
}

export default ProductDetails

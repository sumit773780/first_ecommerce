import { Container, Form, Button } from "react-bootstrap";

const Checkout = () => {
  return (
    <Container className="py-4">
      <h3>Checkout</h3>

      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Address</Form.Label>
          <Form.Control />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Payment Method</Form.Label>
          <Form.Select>
            <option>COD</option>
            <option>Online Payment</option>
          </Form.Select>
        </Form.Group>

        <Button>Place Order</Button>
      </Form>
    </Container>

  )
}

export default Checkout

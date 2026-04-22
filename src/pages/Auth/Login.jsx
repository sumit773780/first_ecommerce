import React, { useState } from "react";
import { Container, Row, Col, Form, Button, InputGroup } from "react-bootstrap";
import { FaGoogle, FaApple, FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter email and password");
    } else {
      setError("");
      navigate("/"); 
    }
  };

  return (
    <Container fluid className="vh-100 d-flex justify-content-center align-items-center bg-info">
      <Row className="w-100 justify-content-center">
        <Col xs={12} sm={8} md={4} className="p-4 bg-white shadow rounded">

          <h3 className="text-center mb-4 fw-bold fs-4">Login to E<span className="text-info">Commerce</span></h3>

          {error && <div className="alert alert-danger">{error}</div>}
          <Form onSubmit={handleLogin}>
            <Form.Group className="mb-3" controlId="formEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>
            <Form.Group className="mb-2" controlId="formPassword">
              <Form.Label>Password</Form.Label>
              <InputGroup>
                <Form.Control
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <Button
                  variant="outline-secondary"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </Button>
              </InputGroup>
            </Form.Group>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <Form.Check
                type="checkbox"
                label="Remember Me"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <Button variant="link" className="p-0">
                Forgot Password?
              </Button>
            </div>
            <Button type="submit" variant="primary" className="w-100 mb-2">
              Login
            </Button>
            <hr />
            <Button variant="danger" className="w-100 mb-2">
              <FaGoogle className="me-2" /> Login with Google
            </Button>
            <Button variant="dark" className="w-100">
              <FaApple className="me-2" /> Login with Apple
            </Button>
          </Form>

        </Col>
      </Row>
    </Container>
  );
};

export default Login;
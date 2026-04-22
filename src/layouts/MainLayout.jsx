import { Link, Outlet, useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import { Badge, Button, Container, Form, FormGroup, Nav, Navbar } from "react-bootstrap";
import { Cart } from "react-bootstrap-icons";
import { FiHeart } from "react-icons/fi";
import { TbLogout2 } from "react-icons/tb";
import "./../assets/css/logo.css";
import { FaUserLarge } from "react-icons/fa6";
import { UserContext} from "../context/Context";
import { useContext } from "react";

const MainLayout = () => {

  // const { wishlistItems } = useContext(WishlistContext)
  // const { cartItems } = useContext(CartContext)
  const { username } = useContext(UserContext)

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.setItem("login", false)
    navigate("/Auth/login")
  }

  return (
    <div>

      <Navbar expand="lg" className="bg-dark">
        <Container fluid className="d-flex align-items-center justify-content-between">

          <Navbar.Brand as={Link} to={""} className="fw-bold fs-4 logo">
            E-Commerce
          </Navbar.Brand>

          <Form className="mx-5">
            <FormGroup className="search">
              <Form.Control placeholder="Search For Products And Brands Names" />
            </FormGroup>
          </Form>
           <strong className="text-white">Welcome! {username}</strong>

          <Navbar.Toggle />
          <Navbar.Collapse>
            <Nav className="ms-auto align-items-center gap-3">

              <Nav.Link as={Link} to="/login" className="text-white">
                Login
              </Nav.Link>

              <Button onClick={handleLogout}>
                <TbLogout2 size={25} className="text-danger" />
              </Button>

              <Nav.Link as={Link} to="/profile" className="text-white">
                <FaUserLarge size={25} />
              </Nav.Link>

              <Nav.Link as={Link} to="/cart" className="text-light fs-5">
                <Cart size={24} /> Cart
              </Nav.Link>
              <Badge className="rounded-5 bg-warning">
                {/* {cartItems?.length || 0} */}0
              </Badge>

              <Nav.Link as={Link} to="/wishlist" className="text-light fs-5">
                <FiHeart size={24} /> Wishlist
              </Nav.Link>
              <Badge className="rounded-5 bg-warning">
                {/* {wishlistItems?.length || 0} */}0
              </Badge>

            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <div className="container mt-4">
        <Outlet />
      </div>

      <Footer />
    </div>
  );
};

export default MainLayout;
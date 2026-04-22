import axios from "axios";
import React, { useEffect, useState } from "react";
import { Button, Card, Col, Container, Row, Spinner } from "react-bootstrap";
import { FiHeart } from "react-icons/fi";
import { fetchProducts } from "../../api/Products";

const FetchApi = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // const getProducts = async () => {
  //   try {
  //     const response = await axios.get("https://dummyjson.com/products");
  //     setProducts(response.data.products);
  //   } catch (error) {
  //     setError(error);
  //   } finally {
  //     setTimeout(() => {
  //       setLoading(false);
  //     }, 1500);
  //   }
  // };
  const getProducts =  async () => {
  try {
      const response = await fetchProducts();
      setProducts(response.products);
    } catch (error) {
      setError(error);
    } finally {
      setTimeout(() => {
        setLoading(false);
      }, 1000);
    }
    
  }

  useEffect(() => {
    setLoading(true);
    getProducts();
  }, []);

  return (
    <div>
      <Container>
        <Row>
          {/* {JSON.stringify(products,null,2)} */}
          {loading ? (
            <div>
              <Spinner />
            </div>
          ) : (
            <>
              {products.map((product) => (
                <Col md={3} className="gy-4" key={product.id}>
                  <Card>
                    <Card.Img src={product.thumbnail} />
                    <Card.Body>
                      {product.title}
                      <hr />
                      <strong>Price: {product.price}</strong>
                      <Row className="mt-2">
                        <Col md={8}>
                          <Button>Add to Cart</Button>
                        </Col>
                        <Col>
                          <Button variant="outline-danger">
                            <FiHeart size={15} />
                          </Button>
                        </Col>
                      </Row>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </>
          )}
        </Row>
      </Container>
    </div>
  );
};

export default FetchApi;
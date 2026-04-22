import { Card, Button } from "react-bootstrap";

const Productcard = ({ product, asd = "default" }) => {
  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={
          product?.image
            ? product.image
            : "https://dummyimage.com/200x200/000/fff.png&text=No+Image"
        }
        style={{
          height: "200px",
          width: "100%",
          objectFit: "contain",
          backgroundColor: "#fff",
        }}
      />

      <Card.Body>
        <Card.Title>{product?.title || "No Title"}</Card.Title>
        <Card.Text>
          <b>₹{product?.price || "0"}</b>
        </Card.Text>

        <div className="d-flex gap-2">
          {asd === "wishlist" ? (
            <>
              <Button variant="primary" size="sm">Move to Cart</Button>
              <Button variant="outline-danger" size="sm">Remove</Button>
            </>
          ) : (
            <>
              <Button variant="primary" size="sm">Add to Cart</Button>
              <Button variant="outline-danger" size="sm">Wishlist</Button>
            </>
          )}
        </div>
      </Card.Body>
    </Card>
  );
};

export default Productcard;
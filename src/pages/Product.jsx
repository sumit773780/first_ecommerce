import { useEffect, useState } from "react";
// import { getAllProducts } from "../services/api";
import Productcard from "../components/Productcard";

const Product = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getAllProducts();
      console.log("API Data:", data);
      setProducts(data);
    };

    fetchData();
  }, []);

  return (
    <div className="container my-4">
      <h2 className="mb-3">All Products</h2>

      <div className="row g-3">
        {products.length === 0 ? (
          <p>Loading products...</p>
        ) : (
          products.map((item) => (
            <div className="col-md-3" key={item.id}>
              <Productcard product={item} />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Product;
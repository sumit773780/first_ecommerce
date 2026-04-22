import { useState } from "react";
import { Nav } from "react-bootstrap";

const CategoryBar = () => {
    const [active, setActive] = useState("Electronics");
    const categories = ["Electronics", "Clothing", "Shoes", "Home", "Books"];

    return (
        <Nav className="bg-info justify-content-center p-3 shadow-sm rounded mt-4">
            {categories.map((cat) => (
                <Nav.Link
                    key={cat}
                    onClick={() => setActive(cat)}
                    className={`mx-2 fw-semibold ${
                        active === cat ? "text-white bg-danger rounded px-3" : "text-danger"
                    }`}
                    style={{ cursor: "pointer", transition: "0.2s" }}
                >
                    {cat}
                </Nav.Link>
            ))}
        </Nav>
    );
};

export default CategoryBar;
import { createBrowserRouter, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import Product from "../pages/Product";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import Profile from "../pages/Profile";
import ProductDetails from "../pages/ProductDetails";
import Login from "../pages/Auth/Login";
import NotFound404 from "../pages/NotFound404";
import AddToWishlist from "../pages/AddToWishlist";
// import FetchApi from "../pages/api/FetchApi";

const router = createBrowserRouter([
    {path:"*", element:<Navigate to="/404"/>},
    {path:"/404", element:<NotFound404 />},
    {
        path: "/",
        element: <MainLayout />,
        children: [
            { index: true, element: <Home /> },

            { path: "products", element: <Product /> },
            { path: "productdetails/:id", element: <ProductDetails /> },
            { path: "cart", element: <Cart /> },
            { path: "wishlist", element: <AddToWishlist /> },
            { path: "checkout", element: <Checkout /> },
            { path: "profile", element: <Profile /> },
            { path: "login", element: <Login /> },
            // {path: "fetch-api" , element:<FetchApi/>},
        ],
    },
]);

export default router;
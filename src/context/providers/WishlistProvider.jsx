// import { useReducer } from "react";
// import { WishlistContext } from "../Context";

// const WishlistProvider = ({ children }) => {
//     const initialState = {
//         userId: 1,
//         wishlistItem: [
//             {
//                 id: 1,
//                 title: "",
//                 thumbnails: ""
//             },
//             {
//                 id: 2,
//                 title: "",
//                 thumbnails: ""
//             },
//         ]

//     }
//     const [wishlistState, wishlistDispatch] = useReducer(WislistReducer, initialState)
//     return (
//         <WishlistContext.Provider value={{ username }}>
//             {children}
//         </WishlistContext.Provider>
//     );
// };

// export default WishlistProvider;
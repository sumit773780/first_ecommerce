import { RouterProvider } from 'react-router-dom'
import UserProvider from './context/providers/UserProvider'
// import WishlistProvider from './context/providers/WishlistProvider'
// import CartProvider from './context/providers/CartProvider'
import router from './routes/AppRouter'

function App() {
  return (
    <UserProvider>
          <RouterProvider router={router} />
    </UserProvider>
  )
}

export default App
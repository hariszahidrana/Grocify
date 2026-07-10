import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home/Home";
import Fruits from "./components/Fruits/Fruits";
import Dairy from "./components/Dairy/Dairy";
import SeaFood from "./components/SeaFood/SeaFood";
import AllProducts from "./components/AllProducts/AllProducts";
import Layout from "./components/Layout/Layout";
import AboutPage from "./pages/AboutPage";
import ProcessPage from "./pages/ProcessPage";
import ContactPage from "./pages/ContactPage";
import WishlistPage from "./pages/WishlistPage";
import CartPage from "./pages/CartPage";
import "./App.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/fruits",
        element: <Fruits />,
      },
      {
        path: "/dairy",
        element: <Dairy />,
      },
      {
        path: "/seafood",
        element: <SeaFood />,
      },
      {
        path: "/allproducts",
        element: <AllProducts />,
      },
      {
        path: "/about",
        element: <AboutPage />,
      },
      {
        path: "/process",
        element: <ProcessPage />,
      },
      {
        path: "/contact",
        element: <ContactPage />,
      },
      {
        path: "/wishlist",
        element: <WishlistPage />,
      },
      {
        path: "/cart",
        element: <CartPage />,
      },
    ],
  },
]);

function App() {
  return (
    <div className="max-w-[1400px] mx-auto overflow-x-hidden">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
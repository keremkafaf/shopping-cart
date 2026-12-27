import ErrorPage from "./Error.jsx";
import App from "./App.jsx";
import Cart from "./components/Cart.jsx";
import Shop from "./components/Shop.jsx";

const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/shop",
    element: <Shop />,
    errorElement: <ErrorPage />,
  },
];

export default routes;

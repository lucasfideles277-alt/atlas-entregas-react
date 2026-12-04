import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import Orderpage from "./components/orderpage/orderpage.jsx";
import { createBrowserRouter, Route, RouterProvider } from "react-router-dom";
import Delivery from "./components/delivery-list/Delivery.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/order",
    element: <Orderpage />,
  },
],
{
    basename: "/atlas-entregas-react",
  }                                  
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);

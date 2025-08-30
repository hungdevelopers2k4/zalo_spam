import { createBrowserRouter } from "react-router-dom";
import App from "../App"
import Home from "../web/home"
import Login from "../components/login"
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
        {
            path: "/",
            element:<Home/>
        },
    ],
    
  },
  {
        path: "/dang_nhap",
        element: <Login />,
    },
]);
export default router;
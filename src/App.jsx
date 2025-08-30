import { Outlet } from "react-router";
import { useSelector } from "react-redux";
import Navbar from "./components/navbar/navbar"
import "./sass/index.scss";
import './index.css';

export default function App() {
  const { isAuthenticated, user } = useSelector(state => state.auth);
  
  return (
    <div>
      <Navbar isAuthenticated={isAuthenticated} user={user} />
      <Outlet />
    </div>
  );
}
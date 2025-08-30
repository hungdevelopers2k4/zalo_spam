import { Link } from "react-router"
const Navbar = () => {
  return (
    <div className="w-full bg-black fixed">
        <div className="container p-4 flex text-white  text-xl justify-between">
            <Link className="text-white" to="/">Home</Link>
            <Link to="/dang_nhap" className="text-white">login</Link>
        </div>
    </div>
  )
}

export default Navbar
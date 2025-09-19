import { Link } from "react-router-dom";
export default function Navbar(){
  return (
    <nav className="bg-white shadow py-4">
      <div className="container mx-auto flex justify-between items-center px-4">
        <Link to="/" className="text-2xl font-bold text-blue-600">RentSoko</Link>
        <div className="flex space-x-4">
          <Link to="/browse" className="hover:text-blue-600">Browse</Link>
          <Link to="/login" className="hover:text-blue-600">Login</Link>
          <Link to="/signup" className="bg-blue-600 text-white px-3 py-1 rounded">Sign Up</Link>
        </div>
      </div>
    </nav>
  );
}


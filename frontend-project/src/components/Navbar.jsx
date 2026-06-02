import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 p-4">
      <div className="flex gap-4 text-white">

        <Link to="/employee">
          Employee
        </Link>

        <Link to="/department">
          Department
        </Link>

        <Link to="/salary">
          Salary
        </Link>

        <Link to="/reports">
          Reports
        </Link>

        <Link to="/">
          Logout
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;
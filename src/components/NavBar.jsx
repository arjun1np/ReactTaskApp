import { Link, useNavigate } from "react-router-dom";
import { auth } from "../auth";

export default function NavBar() {
  const navigate = useNavigate();
  const loggedIn = auth.isLoggedIn();

  const handleLogout = () => {
    auth.logout();
    navigate("/login");
  };

  return (
    <nav className="nav">
      <div className="brand">TaskApp</div>
      <div className="links">
        {loggedIn ? (
          <>
            <Link to="/tasks">Tasks</Link>
            <button className="btn" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

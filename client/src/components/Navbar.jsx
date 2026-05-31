import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav>
      <h2>Community Forum</h2>

      <div className="nav-center">
        <Link to="/dashboard">
          Dashboard
        </Link>

        <Link to="/create">
          Create Discussion
        </Link>
      </div>

      <div className="nav-right">
        <img
          src={`https://ui-avatars.com/api/?name=${user?.name}`}
          alt="avatar"
          className="avatar"
        />

        <span className="user-name">
          {user?.name}
        </span>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
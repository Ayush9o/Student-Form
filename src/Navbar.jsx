import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "#111827",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        padding: "15px 40px",
      }}
    >
      <div>
        <Link to="/student-profile" style={{ color: "white", margin: "10px" }}>
          Student Profile
        </Link>
        <Link to="/student-form" style={{ color: "white", margin: "10px" }}>
          Student Form
        </Link>
        <Link to="/artical" style={{ color: "white", margin: "10px" }}>
          Artical
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;

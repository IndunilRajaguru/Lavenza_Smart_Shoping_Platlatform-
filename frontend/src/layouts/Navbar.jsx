import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 40px",
        background: "#111827",
        color: "#fff",
      }}
    >
      <h2>Lavenza</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>
          Home
        </Link>

        <Link to="/shop" style={{ color: "#fff", textDecoration: "none" }}>
          Shop
        </Link>

        <Link to="/cart" style={{ color: "#fff", textDecoration: "none" }}>
          Cart
        </Link>

        <Link to="/login" style={{ color: "#fff", textDecoration: "none" }}>
          Login
        </Link>
      </div>
    </nav>
  );
}
 import { Link, NavLink } from "react-router-dom";
import { useApp } from "../context";
import logo from "../assets/logo.jpeg";

export default function Navbar() {
  const { cartCount } = useApp();

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        <img src={logo} alt="Dar Agora" />
        <div>
          <strong>أڭورا</strong>
          <small>Dar Agora</small>
        </div>
      </Link>

      <div className="nav-links">
        <NavLink to="/">الرئيسية</NavLink>
        <NavLink to="/books">الكتب</NavLink>
        <NavLink to="/categories">التصنيفات</NavLink>
        <NavLink to="/about">من نحن</NavLink>
        <NavLink to="/reviews">آراء الزبناء</NavLink>
        <NavLink to="/contact">تواصل معنا</NavLink>
        <NavLink to="/privacy">الخصوصية</NavLink>
      </div>

      <Link to="/cart" className="nav-cart">
        🛒
        {cartCount > 0 && <span>{cartCount}</span>}
      </Link>
    </nav>
  );
}
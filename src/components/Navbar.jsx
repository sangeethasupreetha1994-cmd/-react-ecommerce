import { FaHeart, FaShoppingCart } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="navbar">

      {/* LEFT */}
      <h2 className="logo">My Store 🛒</h2>

        {/* CENTER - MENU */}
      <ul className="nav-links">
        <li>Home</li>
        <li>Men</li>
        <li>Women</li>
        <li>Kids</li>
        <li>Accessories</li>
        <li>Sale</li>
      </ul>

      {/* RIGHT */}
      <div className="nav-icons">
        <FaHeart />
        <FaShoppingCart />
      </div>

    </nav>
  );
}
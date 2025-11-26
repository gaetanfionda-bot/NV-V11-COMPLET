import { Link } from "react-router-dom";
export default function Header(){return(<header className="nv-header">
<Link className="nv-logo" to="/">NIGHT VISION</Link>
<nav className="nv-menu"><Link to="/eshop">E-SHOP</Link><Link to="/cart">PANIER</Link><Link to="/admin">ADMIN</Link></nav>
</header>);}
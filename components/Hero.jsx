import { Link } from "react-router-dom";
export default function Hero(){return(<section className="hero-nv">
<h1 className="hero-title">NIGHT VISION</h1><p className="hero-subtitle">L'expérience lumineuse.</p>
<div className="hero-buttons"><Link to="/eshop" className="btn-nv">E-SHOP</Link><Link to="/cart" className="btn-nv-outline">PANIER</Link></div>
</section>);}
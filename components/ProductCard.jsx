import { Link } from "react-router-dom";
export default function ProductCard({product}){return(<div className="product-card">
<video autoplay loop muted playsInline className="product-thumb"><source src={`/videos/${product.ref}.mp4`} type="video/mp4"/></video>
<h3>{product.name}</h3><p className="ref">{product.ref}</p>
<div className="product-buttons"><Link to={`/try/${product.ref}`} className="btn-nv">ESSAYER</Link>
<Link to={`/product/${product.ref}`} className="btn-nv">VOIR</Link></div>
</div>);}
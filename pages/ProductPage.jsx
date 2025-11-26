import {useParams} from "react-router-dom"; import products from "../data/products"; import {useCart} from "../context/CartContext"; import {Link} from "react-router-dom";
export default function ProductPage(){const {ref}=useParams(); const {addToCart}=useCart(); const product=products.find(p=>p.ref===ref);
return(<div className="product-page"><video autoplay loop muted playsInline className="product-full"><source src={`/videos/${product.ref}.mp4`}/></video>
<h1>{product.name}</h1><p>Référence : {product.ref}</p>
<div className="product-buttons"><Link to={`/try/${product.ref}`} className="btn-nv">ESSAYER</Link>
<button className="btn-nv" onClick={()=>addToCart(product)}>AJOUTER AU PANIER</button></div></div>);}
import products from "../data/products"; import ProductCard from "../components/ProductCard";
export default function Eshop(){return(<section className="eshop"><h1 className="eshop-title">E-SHOP</h1>
<div className="products-grid">{products.map((p,i)=><ProductCard key={i} product={p}/> )}</div></section>);}
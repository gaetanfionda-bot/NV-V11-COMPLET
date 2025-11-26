import {useCart} from "../context/CartContext";
export default function Cart(){const {cart,removeFromCart,total}=useCart(); return(<section className="cart"><h1>PANIER</h1>
{cart.length===0 && <p>Votre panier est vide.</p>}
{cart.map((item,i)=>(<div key={i} className="cart-item"><p>{item.name}</p><p>{item.ref}</p><button onClick={()=>removeFromCart(item.ref)}>Supprimer</button></div>))}
<h2>Total : {total+3.5} € (frais de port inclus)</h2></section>);}
import {createContext,useContext,useState} from "react";
const CartContext=createContext(); export function CartProvider({children}){const[cart,setCart]=useState([]);
function addToCart(p){setCart([...cart,p]);} function removeFromCart(r){setCart(cart.filter(p=>p.ref!==r));}
const total=cart.reduce((a,p)=>a+p.price,0);
return(<CartContext.Provider value={{cart,addToCart,removeFromCart,total}}>{children}</CartContext.Provider>);}
export const useCart=()=>useContext(CartContext);
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Eshop from "./pages/Eshop";
import ProductPage from "./pages/ProductPage";
import TryOn from "./pages/TryOn";
import Cart from "./pages/Cart";
import Admin from "./pages/Admin";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { CartProvider } from "./context/CartContext";
export default function App(){return(<CartProvider><Router><Header/><Routes>
<Route path="/" element={<Home/>}/><Route path="/eshop" element={<Eshop/>}/>
<Route path="/product/:ref" element={<ProductPage/>}/><Route path="/try/:ref" element={<TryOn/>}/>
<Route path="/cart" element={<Cart/>}/> <Route path="/admin" element={<Admin/>}/>
</Routes><Footer/></Router></CartProvider>);}
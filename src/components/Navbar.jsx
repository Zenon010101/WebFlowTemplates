import {link, NavLink} from "react-router-dom";
import { Search, ShoppingCart } from "lucide-react";
import "../styles/navbar.css";

function Navbar() {

    return (
        <nav className="navbar">
            <div className="nav-brand">
                <h2>WebFlowTemplates</h2>
            </div>
            <div className="nav-links">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/template">Template</NavLink>
            </div>
            <div className="nav-actions">
                <Search />
                <ShoppingCart />
            </div>
        </nav>
    );
}
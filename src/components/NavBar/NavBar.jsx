import { Link } from "react-router-dom";
import { useState } from "react";
import './NavBar.css';

function NavBar({cart = [], setCart, user, setUser}){
    const [isDropdown, setIsDropdown] = useState(false);
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    function handleSignOut(){
        //Removes the authentication token from the user's local storage
        localStorage.removeItem('token');
        setUser(null);
        setCart([]);
    }
    return (
        <nav className="nav-bar">
            <div className="toy-store-logo">
                <p>The Toy Store</p>
            </div>
            <div className="nav-bar-links">
                <Link to="/">Home</Link>
                <div className="dropdown-button">
                    <button onClick={() => setIsDropdown(!isDropdown)}>
                       Toys 
                    </button>
                    {isDropdown && (
                        <div className="dropdown-menu">
                            <Link to="/category/dolls">Dolls</Link> 
                            <Link to="/category/stuffed-animals">Stuffed Animals</Link> 
                            <Link to="/category/vehicles">Vehicles</Link> 
                        </div>
                    )}
                </div>
                <Link to="/">About Us</Link>
                <Link to="/cart">🛒 Cart ({totalItems})</Link>
                {user ? (
                    <>
                        <span>Hi, {user.username}</span>
                        <button onClick={handleSignOut}>Sign Out</button>
                    </>
                ): (
                    <>
                        <Link to="/signin">Sign In</Link>
                        <Link to="/signup">Sign Up</Link>
                    </>
                )}
            </div>

        </nav>
    )
}

export default NavBar;
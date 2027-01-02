
import {Link } from 'react-router-dom';
export default function Navbar(){
    return(
        <div className="nav-bar-container">
            <nav>
                <Link to="/">Home</Link>
                <Link to="/work">Work</Link>
                <Link to ="/about">About</Link>
                <Link to="/contact">Contact</Link>
            </nav>
            <div className="header-info">
                <h4>INDEPENDENT DESIGN STUDIO</h4>
                <h5>WORLDWIDE ☆</h5>
            </div>
        </div>
    )
};
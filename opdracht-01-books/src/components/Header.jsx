import { Link, Outlet } from 'react-router';

const Header = () => {
    return ( 
        <header className="header">
            <nav className="nav">
                <ul className="ul">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                    <li><Link to="/navigation">Navigation</Link></li>
                    <li><Link to="/booklist">BookList</Link></li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;
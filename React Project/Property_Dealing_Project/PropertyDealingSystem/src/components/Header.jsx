import { Link } from 'react-router-dom';
import logoImage from './pictures/t3.png';
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="containerh d-flex justify-content-between align-items-center">

        <div className="logo">
          <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
            <img src={logoImage} alt="LuxeHomes Logo" />
            <span style={{ color: 'white'}}>Luxe</span>
            <span style={{ color: '#e38724'}}>Homes</span>
          </Link>
        </div>

        <div className="center-nav">
          <Link to="/">Home</Link>
          <Link to="/AboutUs">About</Link>
          <Link to="/GetInTouch">Contact</Link>
        </div>

        <div className="right-buttons">
          <Link to="/Signup" state={{ role: 'seller' }} style={{ textDecoration: 'none' }}>
            <button className="header-btn">Add Property</button>
          </Link>
          <Link to="/FavouriteResults" style={{ textDecoration: 'none' }}>
            <button className="header-btn">Favourites</button>
          </Link>
        </div>

      </div>
    </header>
  );
}

export default Header;

import React from 'react'
import './NavbarStyling.css';

function Navbar(props) {
  return (
    <div>
      <nav>
  <ul class="navbar">
    <li>
      <a href="" class="nav-link">{props.home}</a>
    </li>
    <li>
      <a href="" class="nav-link">{props.about}</a>
    </li>
    <li>
      <a href="" class="nav-link">{props.contact}</a>
    </li>
  </ul>
</nav>
    </div>
  )
}

export default Navbar

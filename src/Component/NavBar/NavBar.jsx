import React from 'react'
import { Link } from 'react-router-dom'
import Style from '../NavBar/navBar.module.css'
export default function NavBar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container">

          {/* Category Dropdown */}
          <div className="btn-group">
            <button
              type="button"
              className={`btn dropdown-toggle ${Style.btnCatg}`}
              data-bs-toggle="dropdown">
              All Category
            </button>

            <ul className="dropdown-menu">
              <li><Link className="dropdown-item" to="#">Computer & Laptop</Link></li>
              <li><Link className="dropdown-item" to="#">Computer & Accessories</Link></li>
              <li><Link className="dropdown-item" to="#">Smart Phone</Link></li>
              <li><Link className="dropdown-item" to="#">HeadPhone</Link></li>
            </ul>
          </div>


          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navLinks">
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Links */}
          <div className="collapse navbar-collapse" id="navLinks">

         
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link className="nav-link" to='/trackorder'>
                  <i className="fa-solid fa-location-dot me-1"></i>
                  Track order
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to='/compare'>
                  <i className="fa-solid fa-arrows-rotate me-1"></i>
                  Compare
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to='/customer'>
                  <i className="fa-regular fa-headphones me-1"></i>
                  Customer Support
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to='/help'>
                  <i className="fa-solid fa-circle-info me-1"></i>
                  Need Help
                </Link>
              </li>
            </ul>

           
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to='/projects'>
                  <i className="fa-solid fa-phone-volume me-1"></i>
                  01122783547
                </Link>
              </li>
            </ul>

          </div>
        </div>

      </nav>
    </>
  )
}

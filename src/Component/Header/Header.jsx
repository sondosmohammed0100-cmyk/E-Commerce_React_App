import React from "react";
import Black from "../../assets/images/Black.png";
import Style from "../Header/header.module.css"
import { Link } from "react-router-dom";
export default function Header() {
  return (
    <>
      <div className="bg-black text-white p-3 position-relative">
        <div className="container d-flex align-items-center">

          {/* Black Friday */}
          <div className="d-flex align-items-center gap-2">
            <span className={`bg-warning px-3 py-1 fw-bold ${Style.rotate}`}>
              Black
            </span>
            <span className="fw-bold fs-5">Friday</span>
          </div>

          {/* Up to 59% */}
          <div className="mx-auto">
            <span>Up to </span>
            <span className="text-warning fw-bold fs-4">59%</span>
            <span> OFF</span>
          </div>

          {/* Button */}
          <button className="btn btn-warning me-3">
            Shop Now →
          </button>

          {/* Close Button */}
          <button className="btn btn-dark text-white position-absolute top-0 end-0 mt-3 me-2"> X </button>

        </div>

      </div>
      {/* Top Navigation */}
      <div className={` ${Style.TopNav} `}>
        <div className="container text-white ">
          <div className="row">
            <div className="col-6 align-items-center">
              <p className="mb-0 pt-1" >Welcome to Clicon online eCommerce store</p>
            </div>
            <div className=" input-group col d-flex align-items-center justify-content-start gap-3  ">
              <p className="mb-0" >Follow us:</p>
              <i className="fa-brands fa-twitter"></i>
              <i className="fa-brands fa-facebook"></i>
              <i className="fa-brands fa-pinterest-p"></i>
              <i className="fa-brands fa-reddit"></i>
              <i className="fa-brands fa-youtube"></i>
              <i className="fa-brands fa-instagram"></i>
              <div className="border-end border-white p-3"></div>

              {/* ENG dropdown */}

              <div className="btn-group">
                <button
                  type="button"
                  className="btn dropdown-toggle text-white"
                  data-bs-toggle="dropdown"
                  aria-expanded="false">
                  Eng
                </button>
                <ul className="dropdown-menu">
                  <li><Link className="dropdown-item" to="#">English</Link></li>
                  <li><Link className="dropdown-item" to="#">Mandarin</Link></li>
                  <li><Link className="dropdown-item" to="#">Russian</Link></li>
                </ul>
              </div>
              {/* USD dropdown */}
              <div className="btn-group">
                <button
                  type="button"
                  className="btn dropdown-toggle text-white"
                  data-bs-toggle="dropdown"
                  aria-expanded="false">
                  USD
                </button>
                <ul className="dropdown-menu">
                  <li><Link className="dropdown-item" to="#">Dollar(USD)</Link></li>
                  <li><Link className="dropdown-item" to="#">Euro(EUR)</Link></li>
                </ul>
              </div>

            </div>
          </div>
        </div>

      </div>
      <hr className="p-0 m-0 text-secondary" />
      {/* Middle Navigation */}
      <div className={` ${Style.TopNav} `}>
        <div className="container text-white">
          <div className="row align-items-center">

            <div className="col-3 d-flex align-items-center fs-3">
              <i className="fa-regular fa-circle-dot"></i>
              <h3 className="ms-2 m-3">CLICON</h3>
            </div>

            <div className="col-6">
              <form className="input-group w-100">
                <input
                  className="form-control py-2 px-3"
                  type="search"
                  placeholder="Search for anything..."
                />
                <button className="btn btn-outline-light px-4">
                  <i className="fa-solid fa-magnifying-glass"></i>
                </button>
              </form>
            </div>
            <div className="col-3 d-flex align-items-center justify-content-end  fs-3 gap-3">
              <i class="fa-solid fa-cart-arrow-down"></i>
              <i class="fa-regular fa-heart"></i>
              <i class="fa-regular fa-user"></i>
            </div>

          </div>
        </div>

      </div>
      

    </>

  );
}

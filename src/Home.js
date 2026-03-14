import React, { Component } from 'react';
import logo from './img/logo.png';

export default class Home extends Component {
  render() {
    return (
      <nav className="navbar navbar-expand-lg sticky-top">
        <div className="container">
          <a className="navbar-brand" href="#">
            <img src={logo} alt="img" />
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#main"
            aria-controls="main"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <i className="fa-solid fa-bars"></i>
          </button>
          <div className="collapse navbar-collapse" id="main">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a
                  className="nav-link p-2 p-lg-3 active"
                  aria-current="page"
                  href="#"
                >
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link p-2 p-lg-3" href="#">
                  services
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link p-2 p-lg-3" href="#">
                  portfolio
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link p-2 p-lg-3" href="#">
                  about
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link p-2 p-lg-3" href="#">
                  contact
                </a>
              </li>
            </ul>
            <div className="search ps-3 pe-3 d-none d-lg-block">
              <i className="fa-solid fa-magnifying-glass"></i>
            </div>
            <a href="#" className="btn  rounded-pill main-btn">
              login
            </a>
          </div>
        </div>
      </nav>
    );
  }
}

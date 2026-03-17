import React from "react";
import { NavLink } from "react-router-dom";
export default function Navbar(){
    return(
        <>
        <header>
        <div className="container">
            <div className="row">
                <div className="col-md-6 pt-3 d-none d-md-inline-block">
                    <ul type="none">
                        <li className="d-inline ms-3"><i className="fa fa-facebook"></i></li>
                        <li className="d-inline ms-3"><i className="fa fa-youtube"></i></li>
                        <li className="d-inline ms-3"><i className="fa fa-whatsapp"></i></li>
                        <li className="d-inline ms-3"><i className="fa fa-instagram"></i></li>
                        <li className="d-inline ms-3"><i className="fa-regular fa-envelope"></i></li>
                    </ul>
                </div>
                <div className="col-md-6 text-end">
                    <button className="btn top_menu_btn float-md-start mt-3">Admission Form</button>
                     <span className="float-start pt-3 ms-4 h5 d-none d-md-inline-block"> | Need help? <i className="fa fa-whatsapp"></i>  +91 98215 16121</span>
                </div>
            </div>
        </div>
        <div className="container">
            <div className="row">
                <div className="col-7 col-md-12">
   <nav className="navbar navbar-expand-lg bg-body-tertiary">
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item ms-3 mt-3">
          <NavLink className="nav-link" to="/">Home</NavLink>
        </li>
         <li className="nav-item ms-3 mt-3">
          <NavLink className="nav-link" to="/about">About Us</NavLink>
        </li>
         <li className="nav-item ms-3 mt-3">
          <NavLink className="nav-link" to="/timetable">Time Table</NavLink>
        </li>
         <li className="nav-item ms-3 mt-3">
          <NavLink className="nav-link" to="/stucorner">Student's Corner</NavLink>
        </li>
         <li className="nav-item ms-3 mt-2 d-none d-md-inline-block">
          <img src="https://mensaclasses.com/images/logo-mensa.png" alt="Mensa Classes Logo" />
        </li>
         <li className="nav-item ms-3 mt-3">
          <NavLink className="nav-link" to="/testimonials">Testimonials</NavLink>
        </li>
         <li className="nav-item ms-3 mt-3">
          <NavLink className="nav-link" to="/courses">Courses</NavLink>
        </li>
        <li className="nav-item ms-3 mt-3">
          <NavLink className="nav-link" to="/result">Result</NavLink>
        </li>
         <li className="nav-item ms-3 mt-3">
          <NavLink className="nav-link" to="/contactus">Contact Us</NavLink>
        </li>
      </ul>
    </div>
</nav>
                </div>
                <div className="col-5 d-inline d-md-none">
                <img src="https://mensaclasses.com/images/logo-mensa.png" alt="Mensa Classes Logo" className="w-100 mt-3" />

                </div>
            </div>
        </div>
        </header>
        </>
    )
}
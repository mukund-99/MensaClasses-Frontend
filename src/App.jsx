import React from "react";
import Navbar from "./pages/Navbar.jsx";
import Footer from "./pages/Footer.jsx";
import Home from "./pages/home/Home.jsx";
import About from "./pages/about/About.jsx";
import Timetable from "./pages/timetable/Timetable.jsx";
import Contactus from "./pages/Contactus/Contactus.jsx";
import Courses from "./pages/Courses/Courses.jsx";
import Testimonials from "./pages/Testimonials/Testimonials.jsx";
import Result from "./pages/Result/Result.jsx";

import './styles.css';

import {BrowserRouter as  Router, Routes, Route } from "react-router-dom";
export default function App(){
    return(
        <>
        <Router>
        <Navbar></Navbar>
            <Routes>
                <Route path="/" element={<Home></Home>}></Route>
                <Route path="/about" element={<About></About>}></Route>
                <Route path="/timetable" element={<Timetable></Timetable>}></Route>
                <Route path="/contactus" element={<Contactus></Contactus>}></Route>
                <Route path="/stucorner" element={<Contactus></Contactus>}></Route>
                <Route path="/testimonials" element={<Testimonials></Testimonials>}></Route>
                <Route path="/courses" element={<Courses></Courses>}></Route>
                <Route path="/result" element={<Result></Result>}></Route>
            </Routes>
        <Footer></Footer>
        </Router>      
  
        </>
    )
}
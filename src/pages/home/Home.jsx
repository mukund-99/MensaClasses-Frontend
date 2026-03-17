import React from "react";
import Slider from './Slider.jsx';
import About from './About.jsx';
import Courses from './Courses.jsx';
import Whychoose from './Whychoose.jsx';
export default function Home(){
    return(
        <>
        <Slider></Slider>
        <About></About>
        <Courses></Courses>
        <Whychoose></Whychoose>
        </>
    )
}
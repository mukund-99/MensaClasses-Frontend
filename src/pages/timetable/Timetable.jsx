import React from "react";
import Courses from './Courses.jsx';
import Timetabledetails from './Timetabledetails.jsx';
export default function Timetable(){
    return(
        <>
         <div className="container-fluid">
            <div className="row">
                <div className="col-12 about_bg">
                    <h1 className="mt-5 ms-5">Time Table</h1>
                </div>
            </div>
            </div>
             {/* Courses Section */}
             <Courses />
             {/* Demo Lecture Tables */}
            <Timetabledetails></Timetabledetails>
            <Timetabledetails></Timetabledetails>
            <Timetabledetails></Timetabledetails>
        </>
    )
}
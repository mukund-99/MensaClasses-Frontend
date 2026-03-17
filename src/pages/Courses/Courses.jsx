import axios from "axios";
import React, { useState, useEffect } from "react";

export default function Courses() {

  const courseList = [
    {
      img: "https://mensaclasses.com/images/E-Learning/adv-auditing_sanidhya.jpg",
      title: "Advanced Auditing & Professional Ethics",
      teacher: "With CA Sanidhya Saraf",
      lang: "Hindi + English",
      hours: "160+ Hours",
      price: "₹ 12,000.00"
    }
  ];

  const [courses, setCourses] = useState();

  useEffect(() => {
    loaddata();
  }, []);

  var loaddata = async () => {
    var courses = await axios.get("http://localhost:1000/courses-api");
    setCourses(courses.data);
  };
  console.log(courses);
  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-12 about_bg">
            <h1 className="mt-5 ms-5">Courses</h1>
          </div>
        </div>
      </div>

      <div className="container mb-3">
        <div className="row">
          <div className="col-12">
            <h3 className="text-center mt-3 mb-3">
              Pendrive Lectures for all Courses are also available. <br />
              For more details contact office.
            </h3>
          </div>

          {/* Card Loop */}
          {courses && courses.map((course, index) => (
            <div className="col-3" key={index}>
              <div className="card">
                <div className="card-header p-0">
                  <img src={`http://localhost:1000/uploads/${course.courses_photo}`} className="w-100" alt="course" />
                </div>
                <div className="card-body">
                  <h4>{course.courses_name}</h4>
                  <p>{course.courses_trainner}</p>
                  <p>{course.courses_language}</p>
                  <p>{course.courses_duration}</p>
                  <p>{course.courses_price}</p>
                  <button className="btn btn-success mt-3">Demo Lectures</button>
                  <button className="btn btn-warning mt-3">Buy Lectures</button>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </>
  );
}

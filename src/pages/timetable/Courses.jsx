import axios from "axios";
import React, { useEffect, useState } from "react";

export default function Courses() {

  const courseList = [
    {
      title: "Junior College",
      desc: "XI, XII",
      img: "https://mensaclasses.com/images/courses/graduate.png",
    },
    {
      title: "Senior College",
      desc: "FY, SY, TY",
      img: "https://mensaclasses.com/images/courses/graduate.png",
    },
    {
      title: "Professional Courses",
      desc: "CA, CMA, CS",
      img: "https://mensaclasses.com/images/courses/graduate.png",
    },
    {
      title: "Foundation Courses",
      desc: "CA Foundation",
      img: "https://mensaclasses.com/images/courses/graduate.png",
    },
    {
      title: "Entrance Exams",
      desc: "CET, JEE Basics",
      img: "https://mensaclasses.com/images/courses/graduate.png",
    },
    {
      title: "Competitive Exams",
      desc: "Banking, SSC, MPSC",
      img: "https://mensaclasses.com/images/courses/graduate.png",
    },
  ];

  const [subjects, setsubjects] = useState();
  useEffect(() => {
    loaddata();
  },[]);
  var loaddata = async () => {
    var subjectslist = await axios.get("http://localhost:1000/subject-api");
    setsubjects(subjectslist.data);
  }

  return (
    <>
      <section className="courses_area">
        <div className="container">

          {/* Top Heading */}
          <div className="row">
            <div className="col-12 text-center">
              <h1 className="h3 mt-4 mb-4">
                Pendrive Lectures for all Courses are also available.  
                For more details contact office.
              </h1>
            </div>
          </div>

          {/* Dynamic Card Grid */}
          <div className="row">
            {subjects && subjects.map((course, index) => (
              <div className="col-md-4 mb-3" key={index}>
                <div className="card text-center p-4 border-0 shadow rounded-4" style={{ background: "#fffceb" }} >
                  <div className="card-header bg-transparent border-0">
                    <img src={`http://localhost:1000/${course.subject_image}`} alt="course icon" style={{ height: "60px", width: "80px" }} />
                  </div>

                  <div className="card card-body text-center border-0" style={{ background: "#fffceb" }} >
                    <h1>{course.subject_name}</h1>
                    <p>{course.subject_description}</p>
                    <button className="btn top_menu_btn">Know More</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}

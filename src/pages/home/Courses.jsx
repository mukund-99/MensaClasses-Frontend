import React, {useState, useEffect} from "react";
import axios from "axios";

export default function Courses(){
    const [subjects, setsubjects] = useState();
    useEffect(() => {
        loaddata();
    },[]);
    var loaddata = async () => {
        var subjectslist = await axios.get("http://localhost:1000/subject-api");
        setsubjects(subjectslist.data);
        console.log(subjectslist.data);
    }
    return(
        <>
        <section className="courses_area">
        <div className="container">
            <div className="row  ">
               <div className="col-12 text-center">
                <h1 className="display-2">Courses</h1>
                <p className="mt-3">Pendrive Lectures for all Courses are also available. For more details contact office.</p>
                <button className="btn top_menu_btn mb-3">View All online Courses</button>
               </div>
            </div>
            <div className="row">
                {subjects && subjects.map((course)=>(
                    <div className="col-md-4 mb-3" key={course.id}>
                        <div className="card  text-center p-4 border-0 shadow rounded-4" style={{"background":"#fffceb"}}>
                        <div className="card-header bg-transparant border-0">
                            <img src={`http://localhost:1000/${course.subject_image}`} alt="course icon" style={{"height":"60px","width":"80px"}} />
                        </div>
                        <div className="card card-body text-center border-0" style={{"background":"#fffceb"}}></div>
                            <h1>{course.subject_name}</h1>
                            <p>{course.subject_description}</p>
                            <button className="btn top_menu_btn">Know More</button>
                        </div>
                    </div>
                ))}
                </div>
            </div>
        </section>
        </>
    )
}
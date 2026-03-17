import React from "react";
export default function About(){
    return(
        <>
        <section className="about_area mb-4">
        <div className="container">
            <div className="row  ">
                <div className="col-md-7">
                    <h1 className="display-4 mt-5">We create Professionals with Strong conceptual clarity.</h1>
                    <p className="mt-3">Our objective is not only to provide conceptual exam oriented coaching but also to develop skills among our student fraternity to enhance their employability / entrepreneurial traits</p>
                </div>
            </div>
        </div>
        </section>
        <section className="about_counter">
            <div className="container">
                <div className="row">
                    <div className="col-md-4 mb-3">
                        <div className="card card-body text-center p-4 border-0 shadow rounded-4" style={{"background":"#fffceb"}}>
                            <i className="fa fa-star display-5 "></i>
                            <h1 className="mt-3">33+</h1>
                            <h1 className="h3 mt-3 mb-4">Years of Experience</h1>
                        </div>
                    </div>
                    <div className="col-md-4 mb-3">
                        <div className="card card-body text-center p-4 border-0 shadow rounded-4" style={{"background":"#fef3ed"}}>
                            <i className="fa fa-user display-5"></i>
                            <h1 className="mt-3">50000+</h1>
                            <h1 className="h3 mt-3 mb-4">Students Enlightened</h1>
                        </div>
                    </div>
                    <div className="col-md-4 mb-3">
                        <div className="card card-body text-center p-4 border-0 shadow rounded-4" style={{"background":"#e5f3fc"}}>
                            <i className="fa fa-certificate display-6"></i>
                            <h1 className="mt-3">33+</h1>
                            <h1 className="h3 mt-3">All India ranks in professional levels</h1>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        </>
    )
}
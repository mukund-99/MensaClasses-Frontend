import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <>
      <footer className="bgcolor" style={{backgroundColor:"#661e92"}}>
        <div className="container">
          <div className="row pt-4 pb-4">
            <div className="col-md-4">
              <div className="row">
                <div className="col-12">
                  <img
                    src="https://mensaclasses.com/images/logo-mensa-white.png"
                    alt="Mensaclasses Footer Logo"
                  />
                </div>

                <div className="col-12">
                  <h3 className="text-white mt-4">Quick Links</h3>
                </div>

                <div className="col-6">
                  <ul className="list-unstyled text-white">
                    <li className="mt-2">
                      <Link to="/batch-schedule" className="text-white">
                        Batch Schedule
                      </Link>
                    </li>
                    <li className="mt-2">
                      <Link to="/students-corner" className="text-white">
                        Student's Corner
                      </Link>
                    </li>
                    <li className="mt-2">
                      <Link to="/courses" className="text-white">
                        Courses
                      </Link>
                    </li>
                    <li className="mt-2">
                      <Link to="/admission" className="text-white">
                        Admission Form
                      </Link>
                    </li>
                    <li className="mt-2">
                      <Link to="/contact" className="text-white">
                        Contact Us
                      </Link>
                    </li>
                  </ul>
                </div>

                <div className="col-6">
                  <ul className="list-unstyled text-white">
                    <li className="mt-2">
                      <Link to="/" className="text-white">
                        Home
                      </Link>
                    </li>
                    <li className="mt-2">
                      <Link to="/about" className="text-white">
                        About Us
                      </Link>
                    </li>
                    <li className="mt-2">
                      <Link to="/timetable" className="text-white">
                        Time Table
                      </Link>
                    </li>
                    <li className="mt-2">
                      <Link to="/results" className="text-white">
                        Results
                      </Link>
                    </li>
                    <li className="mt-2">
                      <Link to="/testimonials" className="text-white">
                        Testimonials
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-md-4 text-white">
              <h3>Head Office</h3>
              <p>
                2nd Floor, Keshav Bhuvan, M.G.Road, Mulund(W), Mumbai - 400080.
              </p>
              <p>
                <a href="tel:+919821516121" className="text-white">
                  +91 98215 16121
                </a>{" "}
                /{" "}
                <a href="tel:+918591416619" className="text-white">
                  +91 85914 16619
                </a>
              </p>
              <p>
                <a href="mailto:mensaclasses@yahoo.co.in" className="text-white">
                  mensaclasses@yahoo.co.in
                </a>
              </p>

              <h3 className="mt-3">Thane Branch</h3>
              <p>
                2nd Floor, Keshav Bhuvan, M.G.Road, Mulund(W), Mumbai - 400080.
              </p>
              <p>
                <a href="tel:+919821516121" className="text-white">
                  +91 98215 16121
                </a>{" "}
                /{" "}
                <a href="tel:+918591416619" className="text-white">
                  +91 85914 16619
                </a>
              </p>
              <p>
                <a href="mailto:mensaclasses@yahoo.co.in" className="text-white">
                  mensaclasses@yahoo.co.in
                </a>
              </p>
            </div>

            <div className="col-md-4">
              <h3 className="text-white">Courses</h3>
              <ul className="list-unstyled text-white mt-3">
                <li className="mt-2">
                  <Link to="/courses/fyjc" className="text-white">
                    F.Y.J.C
                  </Link>
                </li>
                <li className="mt-2">
                  <Link to="/courses/syjc" className="text-white">
                    S.Y.J.C
                  </Link>
                </li>
                <li className="mt-2">
                  <Link to="/courses/ca" className="text-white">
                    CA (CAFC, CA Inter, CA Final)
                  </Link>
                </li>
                <li className="mt-2">
                  <Link to="/courses/cs" className="text-white">
                    CS
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

import axios from "axios";
import React, { useEffect } from "react";
import { useState } from "react";

export default function Slider() {

  const [sliders, setSliders] = useState();
  useEffect(() => {
    loaddata();
  },[]);
  var loaddata = async () => {
    var sliderlist = await axios.get("http://localhost:1000/slider-api");
    setSliders(sliderlist.data);
    console.log(sliderlist.data);
  }
  return (
    <>
      <section className="slider_area">
        <div className="container-fluid">
          <div className="row" style={{backgroundColor:"#661e92"}}>
            <div className="col-3 d-none d-md-inline">
              <img
                src="https://mensaclasses.com/images/33-years.png"
                alt="33 Years"
                className="mt-5 mb-4"
                width="100%"
              />
            </div>
            <div className="col-md-9  p-0">
              <div id="carouselExample" className="carousel slide p-0 h-100 ">
                <div className="carousel-inner  p-0 h-100">
                  {sliders && sliders.map((slider, index) => (
                    <div key={index} className={`carousel-item ${index === 0 ? 'active' : ''} p-0 h-100 `}>
                      <img
                        src={`http://localhost:1000/uploads/${slider.slider_image}`}
                        style={{ height: "100%"}}
                        className="d-block w-100"
                        alt="..." />
                    </div>
                  ))}
                </div>
                <button
                  className="carousel-control-prev"
                  type="button"
                  data-bs-target="#carouselExample"
                  data-bs-slide="prev"
                >
                  <span
                    className="carousel-control-prev-icon"
                    aria-hidden="true"
                  ></span>
                  <span className="visually-hidden">Previous</span>
                </button>
                <button
                  className="carousel-control-next"
                  type="button"
                  data-bs-target="#carouselExample"
                  data-bs-slide="next"
                >
                  <span
                    className="carousel-control-next-icon"
                    aria-hidden="true"
                  ></span>
                  <span className="visually-hidden">Next</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

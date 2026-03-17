import React, { useEffect, useState } from "react";
import Carousel from "react-bootstrap/Carousel";
import axios from "axios";

export default function Testimonials() {

  const [data, setData] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const res = await axios.get("http://localhost:1000/testimonial-api");
    setData(res.data);
  };

  // Separate the lists
  const videoList = data.filter(item => item.tm_type === "video");
  const testimonialList = data.filter(item => item.tm_type === "testimonial");

  return (
    <>
      {/* Videos */}
      <div className="container mt-4 mb-4">
        <h3 className="text-center mb-3">Video Testimonials</h3>
        <div className="row">

          {videoList.map((video, index) => (
            <div className="col-3" key={index}>
              <div className="card">
                <div className="card-header p-0">
                  <iframe src={video.tm_video} className="w-100" style={{ height: "200px" }} title={index} allowFullScreen></iframe>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>

      {/* Text Testimonials */}
      <div className="container mt-4 mb-4">
        <h3 className="text-center mb-3">What People Say</h3>

        <Carousel>
          {testimonialList.map((testi, index) => (
            <Carousel.Item key={index}>
              <div className="text-center px-4">
                <p className="fst-italic">"{testi.tm_text}"</p>
                <p>⭐⭐⭐⭐⭐</p>

                <img src={`http://localhost:1000/${testi.tm_image}`} alt={testi.tm_name} className="rounded-circle mb-3" style={{ width: "120px", height: "120px" }} />

                <h5>{testi.tm_name}</h5>
              </div>
            </Carousel.Item>
          ))}
        </Carousel>
      </div>
    </>
  );
}

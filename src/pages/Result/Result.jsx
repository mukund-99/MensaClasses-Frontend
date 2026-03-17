import axios from "axios";
import React, { useEffect, useState } from "react";

export default function Result() {
  const [result, setResult] = useState([]);

  useEffect(() => {
    loaddata();
  }, []);

  const loaddata = async () => {
    const results = await axios.get("http://localhost:1000/result-api");
    setResult(results.data);
  };

  // Filter data from API
  const rankHolders = result.filter(
    (item) => item.result_category === "rankHolders"
  );
  const toppers = result.filter((item) => item.result_category === "toppers");

  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-12 about_bg">
            <h1 className="mt-5 ms-5">Wall of Fame</h1>
          </div>
        </div>
      </div>

      {/* Rank Holders */}
      <div className="container-fluid py-5">
        <h1 className="text-center fw-bold" style={{ fontSize: "45px" }}>
          Our All India 1<sup>st</sup> Rank Holders
        </h1>
      </div>

      <div className="container my-5">
        <div className="row g-4">
          {rankHolders.map((holder, index) => (
            <div key={index} className="col-md-6 col-sm-6 col-12">
              <div className="card shadow border-0 h-100">
                <img
                  src={`http://localhost:1000/uploads/${holder.result_image}`}
                  alt={holder.result_name}
                  className="card-img-top"
                  style={{ height: "260px", objectFit: "cover" }}
                />

                <div className="card-body text-center">
                  <h5 className="fw-bold mt-2">{holder.result_name}</h5>
                  <p className="text-danger fw-bold">
                    {holder.result_rank_title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container-fluid text-dark py-5">
        <h1 className="text-center fw-normal" style={{ fontSize: "45px" }}>
          Imparting Educational Excellence Since 1994
        </h1>
      </div>

      {/* Toppers */}
      <div className="container my-5">
        <div className="row g-4">
          {toppers.map((topper, index) => (
            <div key={index} className="col-md-3 col-sm-6 col-12">
              <div className="card shadow-sm border-0 h-100">
                <img
                  src={`http://localhost:1000/uploads/${topper.result_image}`}
                  className="card-img-top"
                  alt={topper.result_name}
                  style={{ height: "250px", objectFit: "cover" }}
                />

                <div className="card-body text-center">
                  <h5 className="fw-bold mt-2">{topper.result_name}</h5>
                  <p className="text-success fw-bold fs-4">
                    {topper.result_rank_title}
                  </p>
                  <p>CA Intermediate May 2023</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

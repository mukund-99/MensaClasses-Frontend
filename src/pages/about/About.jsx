import axios from "axios";
import React, { useEffect, useState } from "react";
import DOMPurify from "dompurify";

function SafeHtml({ html }) {
  // sanitize on render
  const clean = DOMPurify.sanitize(html || "", {
    USE_PROFILES: { html: true } // sensible defaults: allow common tags/attributes
  });
  return <div dangerouslySetInnerHTML={{ __html: clean }} />;
}

export default function About() {
  const [about, setabout] = useState([]);

  useEffect(() => {
    loaddata();
  }, []);

  var loaddata = async () => {
    var res = await axios.get("http://localhost:1000/about-us-api");
    setabout(res.data);
  };

  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-12 about_bg">
            <h1 className="mt-5 ms-5">About Us</h1>
          </div>
        </div>

        {about.map((abt, index) => (
          <div className="row mt-5 mb-5 align-items-center" key={index}>
            {index % 2 === 0 ? (
              <>
                {/* Image Left */}
                <div className="col-md-6">
                  <img src={`http://localhost:1000/uploads/${abt.about_image}`} alt="About 1" className="w-100 rounded-2"/>
                </div>

                {/* Text Right */}
                <div className="col-md-6">
                  <h1 className="display-5 mt-4">{abt.about_title}</h1>
                  <p><SafeHtml html={abt.about_description} /></p>
                </div>
              </>
            ) : (
              <>
                {/* Text Left */}
                <div className="col-md-6">
                  <h1 className="display-5 mt-4">{abt.about_title}</h1>
                  <p><SafeHtml html={abt.about_description} /></p>
                </div>

                {/* Image Right */}
                <div className="col-md-6">
                  <img src={`http://localhost:1000/uploads/${abt.about_image}`} alt="About 2" className="w-100 rounded-2" />
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

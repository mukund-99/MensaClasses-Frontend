import React from "react";

export default function Timetabledetails() {

  const demoLectures = [
    {
      "BK XI th (F.Y.J.C.)": "BK Demo lecture 1",
      "Maths XI th (F.Y.J.C.)": "Maths Demo lecture 1",
      "BK XII th (S.Y.J.C.)": "BK Demo lecture",
      "CA Foundation Accounts": "Accounts Demo lecture",
      "CA Inter Advanced Accounts": "Advanced Accounts Demo lecture"
    },
    {
      "BK XI th (F.Y.J.C.)": "BK Demo lecture 2",
      "Maths XI th (F.Y.J.C.)": "Maths Demo lecture 2",
      "BK XII th (S.Y.J.C.)": "BK Demo lecture 2",
      "CA Foundation Accounts": "Accounts Demo lecture 2",
      "CA Inter Advanced Accounts": "Advanced Accounts Demo lecture 2"
    },
    {
      "BK XI th (F.Y.J.C.)": "BK Demo lecture 3",
      "Maths XI th (F.Y.J.C.)": "Maths Demo lecture 3",
      "BK XII th (S.Y.J.C.)": "BK Demo lecture 3",
      "CA Foundation Accounts": "Accounts Demo lecture 3",
      "CA Inter Advanced Accounts": "Advanced Accounts Demo lecture 3"
    }
  ];

  const headers = Object.keys(demoLectures[0]);

  return (
    <>
      <section className="pt-4 pb-4" style={{ background: "#e3f3ff" }}>
        <div className="container mt-3 mb-3">
          <div className="row">
            <div className="col-12 text-center">
              <h1 className="display-4">Demo Lectures</h1>
            </div>
            <div className="col-12">
              <h2>Demo Lecture Link</h2>
              <table className="table table-bordered table-lg table-secondary">
                <thead>
                  <tr>
                    {headers.map((header, idx) => (
                      <th key={idx}>{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {demoLectures.map((lecture, idx) => (
                    <tr key={idx}>
                      {headers.map((header, i) => (
                        <td key={i}>{lecture[header]}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

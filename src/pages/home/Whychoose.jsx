import React,{useState, useEffect} from "react";
import axios from "axios";

export default function Whychoose(){

    const [whychooseus, setWhychooseus] = useState([]);

    useEffect(() => {
        loaddata();
    },[]);

    const loaddata = async () => {
        const data = await axios.get("http://localhost:1000/why-choose-us-api");
        setWhychooseus(data.data);
    }

    // Split data into 3 parts
    const leftCards   = whychooseus.slice(0, 3);
    const rightCards  = whychooseus.slice(3, 6);
    const bottomCards = whychooseus.slice(6, 9);

    return(
        <>
        <section className="whychoose_area mb-4 pb-4">
        <div className="container">

            {/* Heading */}
            <div className="row">
                <div className="col-md-12 text-center">
                    <h1 className="display-4 mt-5">
                        An Investment in Knowledge <br/> pays the Best Interest
                    </h1>
                </div>
            </div>

            {/* MAIN ROW */}
            <div className="row">

                {/* ---------- LEFT 3 CARDS ---------- */}
                <div className="col-md-4">
                    {leftCards.map(item => (
                        <div className="card card-body border-0 mt-3" key={item.wcu_id}>
                            <div className="row">
                                <div className="col-8 text-end">
                                    <h4>{item.wcu_title}</h4>
                                </div>
                                <div className="col-4">
                                    <div className="whychoose_icons text-center">
                                        <img 
                                            src={`http://localhost:1000/${item.wcu_image}`}
                                            className="w-75 h-75 mt-2"
                                            alt="" 
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ---------- CENTER IMAGE ---------- */}
                <div className="col-md-4 mt-3 mb-3">
                    <div className="card card-body border-0">
                        <img 
                            src="https://mensaclasses.com/images/33-years.jpg"
                            alt="33 Years" 
                            className="rounded-3" 
                        />
                    </div>
                </div>

                {/* ---------- RIGHT 3 CARDS ---------- */}
                <div className="col-md-4">
                    {rightCards.map(item => (
                        <div className="card card-body border-0 mt-3" key={item.wcu_id}>
                            <div className="row">
                                <div className="col-4">
                                    <div className="whychoose_icons text-center">
                                        <img 
                                            src={`http://localhost:1000/${item.wcu_image}`}
                                            className="w-75 h-75 mt-2"
                                            alt="" 
                                        />
                                    </div>
                                </div>
                                <div className="col-8 text-start">
                                    <h4>{item.wcu_title}</h4>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>

            {/* ---------- BOTTOM 3 CARDS ---------- */}
            <div className="row">
                {bottomCards.map(item => (
                    <div className="col-md-4" key={item.wcu_id}>
                        <div className="card card-body border-0 mt-3">
                            <div className="row">
                                <div className="whychoose_icons text-center col-4">
                                    <img 
                                        src={`http://localhost:1000/${item.wcu_image}`}
                                        className="w-75 h-75 mt-2" 
                                        alt={item.wcu_title} 
                                    />
                                </div>
                                <div className="col-8 text-start">
                                    <h4>{item.wcu_title}</h4>
                                </div>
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

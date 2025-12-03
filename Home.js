import img11 from '../Images/img (11).png';
import img12 from '../Images/img (12).png';
import img1 from '../Images/img (1).png';
import img2 from '../Images/img (2).png';
import img8 from '../Images/img (8).png';

import img20 from '../Images/img (20).png';
import img17 from '../Images/img (17).png';
import img21 from '../Images/img (21).png';
import img19 from '../Images/img (19).png';
import img10 from '../Images/img (10).png';

import { NavLink } from 'react-router-dom';

function Home() {
    return (
        <>
            <div id="demo" className="carousel slide mt-2" data-bs-ride="carousel">

                {/* Indicators */}
                <div className="carousel-indicators">
                    {[...Array(10)].map((_, i) => (
                        <button
                            key={i}
                            type="button"
                            data-bs-target="#demo"
                            data-bs-slide-to={i}
                            className={i === 0 ? "active" : ""}
                        ></button>
                    ))}
                </div>

                {/* Slides */}
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img src={img20} alt="img" className="d-block mx-auto" style={{ height: "600px", objectFit: "contain" }} />
                    </div>
                    <div className="carousel-item">
                        <img src={img1} alt="img" className="d-block mx-auto" style={{ height: "600px", objectFit: "contain" }} />
                    </div>
                    <div className="carousel-item">
                        <img src={img2} alt="img" className="d-block mx-auto" style={{ height: "600px", objectFit: "contain" }} />
                    </div>
                    <div className="carousel-item">
                        <img src={img17} alt="img" className="d-block mx-auto" style={{ height: "600px", objectFit: "contain" }} />
                    </div>
                    <div className="carousel-item">
                        <img src={img21} alt="img" className="d-block mx-auto" style={{ height: "600px", objectFit: "contain" }} />
                    </div>
                    <div className="carousel-item">
                        <img src={img19} alt="img" className="d-block mx-auto" style={{ height: "600px", objectFit: "contain" }} />
                    </div>
                    <div className="carousel-item">
                        <img src={img10} alt="img" className="d-block mx-auto" style={{ height: "600px", objectFit: "contain" }} />
                    </div>
                    <div className="carousel-item">
                        <img src={img11} alt="img" className="d-block mx-auto" style={{ height: "600px", objectFit: "contain" }} />
                    </div>
                    <div className="carousel-item">
                        <img src={img8} alt="img" className="d-block mx-auto" style={{ height: "600px", objectFit: "contain" }} />
                    </div>
                    <div className="carousel-item">
                        <img src={img12} alt="img" className="d-block mx-auto" style={{ height: "600px", objectFit: "contain" }} />
                    </div>
                </div>

                {/* Controls */}
                <button className="carousel-control-prev" type="button" data-bs-target="#demo" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon"></span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#demo" data-bs-slide="next">
                    <span className="carousel-control-next-icon"></span>
                </button>

            </div>

            {/* Space */}
            <div style={{ height: "50px" }}></div>

            {/* Simple content below carousel */}
            <div className="container">
                <div className="row">

                    <div className="col-md-4">
                        <div className="card">
                            <img src={img20} alt="" className="card-img-top" style={{ height: "200px", objectFit: "contain" }} />
                            <div className="card-body">
                                <NavLink className="nav-link text-center fw-bold" to="/products"><h3>Smart Home</h3></NavLink>
                                <p>Fresh and healthy plants for your home.</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card">
                            <img src={img2} alt="" className="card-img-top" style={{ height: "200px", objectFit: "contain" }} />
                            <div className="card-body">
                                <NavLink className="nav-link text-center fw-bold" to="/products"><h3>Beautiful Footwear</h3></NavLink>
                                <p>Perfect for your garden and outdoor spaces.</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card">
                            <img src={img17} alt="" className="card-img-top" style={{ height: "200px", objectFit: "contain" }} />
                            <div className="card-body">
                                <NavLink className="nav-link text-center fw-bold" to="/products"><h3>Accessories</h3></NavLink>
                                <p>Bring nature inside with our indoor collection.</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <div className="row mt-4">
                <div className='col-1'></div>
                <div className='col-sm-10 bg-danger'>
                    <NavLink className="nav-link text-center fw-bold" to="/products">
                        <h3>Explore Our More Products!</h3>
                    </NavLink>
                </div>
                <div className='col-1'></div>
            </div>

        </>
    );
}

export default Home;

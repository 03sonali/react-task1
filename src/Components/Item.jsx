import React from "react";
import "../index.css";
import img1 from "../img/p1.jpg";
import img2 from "../img/p2.jpg";
import img3 from "../img/p3.jpg";
import img4 from "../img/p4.jpg";
import img5 from "../img/p5.jpg";
import img6 from "../img/p6.jpg";

function Item() {
  return (
    <div className="card-container">
        <h1>See What's Popular</h1>
      <div className="container">
        <div className="card">
          <div className="card-img">
            <img src={img1} alt="img" width={100} />
          </div>
          <div className="card-body">
            <h2>Custome Bouquets</h2>
            <button type="button">Read More</button>
          </div>
        </div>

        <div className="card">
          <div className="card-img">
            <img src={img2} alt="img" width={100} />
          </div>
          <div className="card-body">
            <h2>Occasion Flowers</h2>
            <button type="button">Read More</button>
          </div>
        </div>

        <div className="card">
          <div className="card-img">
            <img src={img3} alt="img" width={100} />
          </div>
          <div className="card-body">
            <h2>Premade Bouquets</h2>
            <button type="button">Read More</button>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="card">
          <div className="card-img">
            <img src={img4} alt="img" width={100} />
          </div>
          <div className="card-body">
            <h2>Occasion Flowers</h2>
            <button type="button">Read More</button>
          </div>
        </div>

        <div className="card">
          <div className="card-img">
            <img src={img5} alt="img" width={100} />
          </div>
          <div className="card-body">
            <h2>Premade Bouquets</h2>
            <button type="button">Read More</button>
          </div>
        </div>

        <div className="card">
          <div className="card-img">
            <img src={img6} alt="img" width={100} />
          </div>
          <div className="card-body">
            <h2>Custome Bouquets</h2>
            <button type="button">Read More</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Item;

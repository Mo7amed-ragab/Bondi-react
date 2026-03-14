import React, { Component } from 'react';
import img from './img/title.png';
import img1 from './img/furniture_insta1.jpg';
import img2 from './img/furniture_insta2.jpg';
import img3 from './img/furniture_insta3.jpg';
import img4 from './img/furniture_insta4.jpg';
import img5 from './img/furniture_insta5.jpg';
import img6 from './img/furniture_insta6.jpg';
import img7 from './img/furniture_insta5.jpg';
import img8 from './img/furniture_insta1.jpg';
export default class Work extends Component {
  render() {
    return (
      <div className="our-work text-center pt-5 pb-5">
        <div className="container">
          <div className="main-title mt-5 mb-5 position-relative">
            <img className="mb-4 " src={img} alt="img" />
            <h2>We Make This</h2>
            <p className="text-black-50 text-uppercase">PREPARE TO BE AMAZED</p>
          </div>
          <ul className="list-unstyled d-flex justify-content-center mt-5 mb-5">
            <li className="active rounded-pill">All</li>
            <li>Design</li>
            <li>Code</li>
            <li>Photo</li>
            <li>App</li>
          </ul>
          <div className="row">
            <div className="col-sm-6 col-md-4 col-lg-3">
              <div className="box mb-3 bg-white" data-work="Application">
                <img className="img-fluid" src={img1} alt="img" />
              </div>
            </div>
            <div className="col-sm-6 col-md-4 col-lg-3">
              <div className="box mb-3 bg-white" data-work="Application">
                <img className="img-fluid" src={img2} alt="img" />
              </div>
            </div>
            <div className="col-sm-6 col-md-4 col-lg-3">
              <div className="box mb-3 bg-white" data-work="Application">
                <img className="img-fluid" src={img3} alt="img" />
              </div>
            </div>
            <div className="col-sm-6 col-md-4 col-lg-3">
              <div className="box mb-3 bg-white" data-work="Application">
                <img className="img-fluid" src={img4} alt="img" />
              </div>
            </div>
            <div className="col-sm-6 col-md-4 col-lg-3">
              <div className="box mb-3 bg-white" data-work="Application">
                <img className="img-fluid" src={img5} alt="img" />
              </div>
            </div>
            <div className="col-sm-6 col-md-4 col-lg-3">
              <div className="box mb-3 bg-white" data-work="Application">
                <img className="img-fluid" src={img6} alt="img" />
              </div>
            </div>
            <div className="col-sm-6 col-md-4 col-lg-3">
              <div className="box mb-3 bg-white" data-work="Application">
                <img className="img-fluid" src={img7} alt="img" />
              </div>
            </div>
            <div className="col-sm-6 col-md-4 col-lg-3">
              <div className="box mb-3 bg-white" data-work="Application">
                <img className="img-fluid" src={img8} alt="img" />
              </div>
            </div>
          </div>
          <div className="d-flex justify-content-center mt-5 ">
            <a href="#" className="btn text-uppercase rounded-pill main-btn">
              I Want More
            </a>
          </div>
        </div>
      </div>
    );
  }
}

import React, { Component } from 'react';

import testimg from './img/furniture_img1.jpg';
import testimg1 from './img/furniture_img2.jpg';
import testimg2 from './img/furniture_img3.jpg';
import testimg3 from './img/furniture_img6.jpg';

export default class Luke extends Component {
  render() {
    return (
      <div className="team text-center pb-5 pt-5">
        <div className="container pb-5 pt-5">
          <h2 className="fw-bold">Meet The Team</h2>
          <p className="text-black-50 mb-5">
            Donec rutrum congue leo eget malesuada. Mauris blandit aliquet elit,
            eget tincidunt nibh pulvinar a. Pellentesque in ipsum id orci porta
            dapibus. Proin eget tortor risus.Donec sollicitudin molestie
            malesuada.
          </p>
          <div className="row">
            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="box bg-white">
                <img className="img-fluid" src={testimg} alt="img" />
                <h4 className="p-3 text-light">Luke Skywalker</h4>
                <blockquote className="text-black-50 p-3">
                  “I don't understand how we got by those troops. I thought we
                  were dead.“
                </blockquote>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="box bg-white">
                <img className="img-fluid" src={testimg1} alt="img" />
                <h4 className="p-3 text-light">Luke Skywalker</h4>
                <blockquote className="text-black-50 p-3">
                  “I don't understand how we got by those troops. I thought we
                  were dead.“
                </blockquote>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="box bg-white">
                <img className="img-fluid" src={testimg2} alt="img" />
                <h4 className="p-3 text-light">Luke Skywalker</h4>
                <blockquote className="text-black-50 p-3">
                  “I don't understand how we got by those troops. I thought we
                  were dead.“
                </blockquote>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="box bg-white">
                <img className="img-fluid" src={testimg3} alt="img" />
                <h4 className="p-3 text-light">Luke Skywalker</h4>
                <blockquote className="text-black-50 p-3">
                  “I don't understand how we got by those troops. I thought we
                  were dead.“
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

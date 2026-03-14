import React, { Component } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCoffee } from '@fortawesome/free-solid-svg-icons';
import img1 from './img/title.png';
export default class Card extends Component {
  render() {
    return (
      <div className="features text-center pt-5 pb-5">
        <div className="container">
          <div className="main-title mt-5 mb-5 position-relative">
            <img className="mb-4 " src={img1} alt="img" />
            <h2>We are Good at</h2>
            <p className="text-black-50 text-uppercase">
              SOME OF THESE STUFF UNDER
            </p>
          </div>
          <div className="row">
            <div className="col-md-6 col-lg-4">
              <div className="feat">
                <div className="icoon position-relative">
                  <FontAwesomeIcon icon={faCoffee} />
                  <FontAwesomeIcon icon={'fa-solid fa-1'} />
                  <FontAwesomeIcon icon="fa-solid fa-pencil" />
                  <i className="fa-solid fa-1 position-absolute bottom-0 number"></i>
                  <i className="fa-solid fa-pencil fa-4x position-absolute bottom-0 icon"></i>
                </div>
                <h4 className="mb-3 mt-3 text-uppercase">GRAPHIC DESIGN</h4>
                <p className="text-black-50 lh-lg">
                  Pellentesque in ipsum id orci porta dapibus. Vivamus magna
                  justo, lacinia eget consectetur sed, convallis at tellus.
                </p>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="feat">
                <div className="icoon position-relative">
                  <i className="fa-solid fa-2 position-absolute bottom-0 number"></i>
                  <i className="fa-solid fa-tv fa-4x position-absolute bottom-0 icon"></i>
                </div>
                <h4 className="mb-3 mt-3 text-uppercase">GRAPHIC DESIGN</h4>
                <p className="text-black-50 lh-lg">
                  Pellentesque in ipsum id orci porta dapibus. Vivamus magna
                  justo, lacinia eget consectetur sed, convallis at tellus.
                </p>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="feat">
                <div className="icoon position-relative">
                  <i className="fa-solid fa-3 position-absolute bottom-0 number"></i>
                  <i className="fa-solid fa-plug fa-4x position-absolute bottom-0 icon"></i>
                </div>
                <h4 className="mb-3 mt-3 text-uppercase">GRAPHIC DESIGN</h4>
                <p className="text-black-50 lh-lg">
                  Pellentesque in ipsum id orci porta dapibus. Vivamus magna
                  justo, lacinia eget consectetur sed, convallis at tellus.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

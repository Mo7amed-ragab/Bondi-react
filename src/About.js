import React, { Component } from 'react';
export default class About extends Component {
  render() {
    return (
      <div className="landing d-flex justify-content-center align-items-center">
        <div className="text-center text-light">
          <h1>Taste the Creativity</h1>
          <p className="fs-6 text-white-50 mb-5">
            we make awesome graphic and web design
          </p>
          <a href="#" className="btn  rounded-pill main-btn">
            Get started
          </a>
        </div>
      </div>
    );
  }
}

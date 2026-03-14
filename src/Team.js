import React, { Component } from 'react'
import testimg from './img/cl_logo1.png'
import testimg1 from './img/cl_logo2.png'
import testimg2 from './img/cl_logo3.png'
import testimg3 from './img/cl_logo4.png'
import testimg4 from './img/cl_logo5.png'
import testimg5 from './img/cl_logo6.png'
export default class Team extends Component {
    render() {
    return (
        <div class="tecn pt-5 pb-5 text-center">
        <div class="container">
            <div class="row align-items-center">
                <div class="col-lg-2 col-md-4 col-sm-6 mt-3 mb-3">
                    <img class="img-fluid" src={testimg} alt="img"/>
                </div>
                <div class="col-lg-2 col-md-4 col-sm-6 mt-3 mb-3">
                    <img class="img-fluid" src={testimg1} alt="img"/>
                </div>
                <div class="col-lg-2 col-md-4 col-sm-6 mt-3 mb-3">
                    <img class="img-fluid" src={testimg2} alt="img"/>
                </div>
                <div class="col-lg-2 col-md-4 col-sm-6 mt-3 mb-3">
                    <img class="img-fluid" src={testimg3} alt="img"/>
                </div>
                <div class="col-lg-2 col-md-4 col-sm-6 mt-3 mb-3">
                    <img class="img-fluid" src={testimg4} alt="img"/>
                </div>
                <div class="col-lg-2 col-md-4 col-sm-6 mt-3 mb-3">
                    <img class="img-fluid" src={testimg5} alt="img"/>
                </div>
            </div>
        </div>
    </div>
    )
}
}

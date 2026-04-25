import React from "react";

import {Link} from 'react-router-dom'
import '../styles/Navbar.css'

const Navbar = () => {
    return (
        <div className="homepage">


            <div className="Navbar">
                <div className="nav-logo">
                    <img src="./mainImages/logo.svg" alt="logo" />
                </div>

                <div className="nav-list">
                    
                    <Link>Home</Link>
                    <Link>Pages</Link>
                    <Link>Services</Link>
                    <Link>Project</Link>
                    <Link>Blok</Link>
                    <Link>Contact</Link>
                </div>

                <div className="nav-search">
                    <img src="./mainImages/search.png" alt="" />
                </div>
            </div>

            
            <div className="hero">
                <h2>Let Your Home <br />
                    Be Unique</h2>
                <h5> There are many variations of the passages of lorem Ipsum <br />
                    <div className="hero-matn" > fromavailable,variations of the passages.</div> </h5>
                <button className="hero-button">

                    Get Started

                    <img src="/mainImages/Vector.png" alt="" />

                </button>
            </div>



        </div>
    )
}

export default Navbar



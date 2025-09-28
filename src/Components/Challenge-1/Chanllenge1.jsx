import React from "react";
import './Chanllenge1.css'
import logo from './logo192.png';


const Challenge1 = () =>{
    return (
        <div>
            <header>
            <nav>
                <img src={logo} alt="logo" />
                <span>React Challenge</span>
            </nav>
            </header>
            <main style={{ backgroundImage: `url(${logo})` }}>
                <h1>Fun to learn React!</h1>
                <ul className="fact-list">
                    <li>Was first released in 2013</li>
                    <li>Was originally created by Jordan Walke</li>
                    <li>Has well over 100K stars on GitHub</li>
                    <li>Is maintained by Facebook</li>
                    <li>Powers thousands of enterprise apps, including mobile apps</li>
                </ul>
            </main>
        </div>
    )

}
export default Challenge1;
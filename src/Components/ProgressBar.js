import React from "react";

import './progressBarStyle.css'

const ProgressBar = ({width: inputWidth}) =>{
    return (
        <React.Fragment>
            <div className="container">
        { inputWidth >=0 && inputWidth <= 100 ?  (
        <div className="innerContainer" style={{width: `${inputWidth}%`}}>{`${inputWidth}%`}</div>)
        : alert("input should be less than 100")
        }
            </div>

        </React.Fragment>
    )
}

export default ProgressBar;
import React, { useState } from "react";
import ProgressBar from "../Components/ProgressBar";

const ProgressPage = () =>{
    const [val, setVal] = useState(10);
    const handleChange = (e) =>{
        setVal(e.target.value)
    }
    return (
        <React.Fragment>
            <div>
               <h1> ProgressBar:</h1>
               <ProgressBar width={val}/>
            </div>
             <form>
          <label for="html">Input Percentage:</label>
          <input type="number" onChange={(e) => handleChange(e)} />
        </form>
            

        </React.Fragment>
    )
}

export default ProgressPage;
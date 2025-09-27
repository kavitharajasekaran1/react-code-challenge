import React, { useState } from "react";

const ShowHideButton = () =>{
    const [show, setShow] = useState(false)

    return (
        <React.Fragment>
           {show && <div>welcome to code challege</div> }
            <button onClick={()=> setShow(!show)}>Show/Hide</button>

        </React.Fragment>
    )
}

export default ShowHideButton;
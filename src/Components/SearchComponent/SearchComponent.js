import React, { useState } from "react";

import './SearchComponent.css'


const SearchComponent =({items}) =>{
    const [query, setQuery] = useState("");

    const filteredItems = items.filter((item) => item.toLowerCase().includes(query.toLowerCase()))

    const handleChange = (value) =>{
        setQuery(value)
    }
    console.log(filteredItems)
    return (
        <React.Fragment>
           <input
           type='text'
           placeholder="Search options..."
           value = {query}
           onChange={(e)=> handleChange(e.target.value)}
           />
           { filteredItems.length > 0 ? (
            <ul>
                {filteredItems.map((item, index) => (
                <li key={index}> {item}</li>))}
            </ul>):
            <div>No items found</div>
            }
        </React.Fragment>
    )
        

}

export default SearchComponent;
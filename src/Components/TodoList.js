import React from "react";
import './TodoStyle.css';

const TodoListItem = (props) =>{
    console.log(props)
    const { ListItem, handleRemove } = props;
    return (
        <React.Fragment>
            <div className="todoItem">
            <li>{ListItem}</li>
            <button onClick={()=> handleRemove()}>X</button>
            </div>
        </React.Fragment>
    )
}

export default TodoListItem;
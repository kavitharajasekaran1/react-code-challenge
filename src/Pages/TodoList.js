import React, { use, useState } from "react";
import TodoListItem from "../Components/TodoList";
import '../Components/TodoStyle.css'


const TodoList = () =>{
    const [item, setItem] = useState("");
    const [todoItem, setTodoItem] = useState([]);
    const handleChangeClick = (e) =>{
        console.log('coming')
        console.log(item)
        setTodoItem([...todoItem, item])
    }

    const handleChange = (e) =>{
        console.log(e.target.value)
        setItem(e.target.value)
    }

    const handleRemoveItem =(item) =>{
        const removedList = todoItem.filter((listItem) => listItem !== item);
        setTodoItem(removedList)
    }
    return (
        <React.Fragment>
            <div className="todoItem">
            <input type='text' onChange={(e)=> handleChange(e)} />
            <button onClick={() => handleChangeClick()}>Add</button>
            </div>
            {todoItem && todoItem.map((item,index) => (<TodoListItem ListItem={item} handleRemove={()=> handleRemoveItem(item)}>{item}</TodoListItem>))}
            

        </React.Fragment>
    )
}

export default TodoList;
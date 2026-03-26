import React, { useEffect, useRef, useState } from 'react'
import './css/Todo.css'
import ToDoItems from './ToDoItems';
let count = 0;

const ToDo = () => {

  const[todos,settodos] = useState([])
  const inputRef = useRef(null)

  const add = () =>{
  settodos([...todos,{no:count++,text:inputRef.current.value,display:""}])
  inputRef.current.value = "";
  localStorage.setItem("todos_count",count)
  }
  
  useEffect(() =>{
  settodos(JSON.parse(localStorage.getItem("todos")));
  count = localStorage.getItem("todos_count");
  },[])
  
  useEffect(() =>{
  setTimeout(() => {
    console.log(todos)
    localStorage.setItem("todos",JSON.stringify(todos))
    },100)
  },[todos])

  return (
    <div className='todo'>
      <div className="todo-header">To-Do List</div>
      <div className="todo-add">
        <input ref={inputRef} type="text" placeholder='Add Your Task' className="todo-input" />
        <div onClick={() => {add()}} className="todo-add-btn">ADD</div>
      </div>
      <div  className="to-do-list">
        {todos.map((item,index) =>{
          return <ToDoItems key={index} no={item.no} settodos={settodos} display={item.display} text={item.text} />
        })}
      </div>

    </div>
  )
}

export default ToDo

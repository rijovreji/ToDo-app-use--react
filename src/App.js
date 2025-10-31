import React from 'react'
import './App.css'
import { useState } from 'react'
function App() {
  const [ToDos,ToDosets] = useState([])
  const [ToDo,ToDoset] = useState('')
  return (
    <div className="app">
      <div className="mainHeading">
        <h1>ToDo List</h1>
      </div>
      <div className="subHeading">
        <br />
        <h2>Whoop, it's Wednesday 🌝 ☕ </h2>
      </div>
      <div className="input">
        <input value={ToDo} onChange={(e)=>ToDoset(e.target.value)} type="text" placeholder="🖊️ Add item..." /> {/*value can repeat this stage*/}
        <i onClick={()=>ToDosets([...ToDos,{id:Date.now(),  text :ToDo , status :false}])} className="fas fa-plus"></i> {/* inside the onclicke are used  for the spread operation . combine two array element on Todosets */}
      </div>
      <div className="todos">
        {
                                        //  in this field there are using map to repeat  the functin

            ToDos.map((obj)=>{     
            
         return (   <div className="todo">
          <div className="left">
            <input onChange={(e)=>{
              console.log(e.target.value)
              console.log(obj)
            }} 
            
            value={obj.status} type="checkbox" name="" id="" />
            <p>{obj.text}</p>
          </div>
          <div className="right">
            <i className="fas fa-times"></i>
          </div>
          
        </div> )
        })}
      </div>
    </div>
  )
}

export default App

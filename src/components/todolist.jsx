// import React,{useState} from 'react'
// import useTodo from '../hooks/useTodo'

// function Todolist() {
//     var [todo,addtodo,deltodo] = useTodo();
//     const [newTodo,setNewTodo] = useState('')
//   return (
//     <div>
//         <h1>Todolist</h1>
//         <input type="text" onChange={(e)=>{setNewTodo(e.target.value)}}/>
//         <button onClick={()=>{addtodo(newTodo)}}>Add</button>
//         <ul>
//             {
//                 todo.map((t)=>{
//                     return <li>{t}
//                     <button onClick={()=>{deltodo()}}>Delete</button>
//                     </li>
//                 })
//             }
//         </ul>
//     </div>
//   )
// }

// export default Todolist

import React, { useState } from 'react'
import useTodo from '../hooks/useTodo'

function Todolist() {
  const [todo, addtodo, deltodo] = useTodo()
  const [newTodo, setNewTodo] = useState('')

  const containerStyle = {
    width: '100%',
  }

  const titleStyle = {
    fontSize: '22px',
    fontWeight: '600',
    marginBottom: '16px',
    color: '#111827',
    textAlign: 'center',
  }

  const inputWrapperStyle = {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
  }

  const inputStyle = {
    flex: 1,
    padding: '10px 12px',
    borderRadius: '8px',
    border: '1px solid #eff2f8ff',
    fontSize: '14px',
    outline: 'none',
  }

  const addButtonStyle = {
    padding: '10px 16px',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#483de0ff',
    color: '#ffffff',
    fontWeight: '500',
    cursor: 'pointer',
  }

  const listStyle = {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  }

  const itemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 12px',
    borderRadius: '8px',
    backgroundColor: '#e4dfdfff',
    border: '1px solid #e5e7eb',
    marginBottom: '8px',
  }

  const deleteButtonStyle = {
    border: 'none',
    backgroundColor: '#ef4444',
    color: '#ffffff',
    borderRadius: '6px',
    padding: '4px 10px',
    cursor: 'pointer',
    fontSize: '12px',
  }

  const handleAdd = () => {
    if (newTodo.trim() === '') return
    addtodo(newTodo)
    setNewTodo('')
  }

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Todo List</h1>

      <div style={inputWrapperStyle}>
        <input
          style={inputStyle}
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add a new task..."
        />
        <button style={addButtonStyle} onClick={handleAdd}>
          Add
        </button>
      </div>

      <ul style={listStyle}>
        {todo.map((t, index) => (
          <li key={index} style={itemStyle}>
            <span>{t}</span>
            <button
              style={deleteButtonStyle}
              onClick={() => deltodo(index)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Todolist

import React from 'react'

export function useTodo() {
  var [todos,setTodos] = React.useState(['Indhu','Uma','Sandy','Bobby'])
  function addtodo(newTodo){
    setTodos((currentTodo) => {
        currentTodo.push(newTodo)
        return [...currentTodo];
    })
  }
  function deltodo(index){
    setTodos((currentTodo) => {
        currentTodo.splice(index,1)
        return [...currentTodo];
    })
  }
  
  return [todos,addtodo,deltodo]
}

export default useTodo;
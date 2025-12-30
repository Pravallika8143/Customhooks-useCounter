import React from 'react'
import { useCounter } from '../hooks/useCounter'

function Counter(props) {
    var [cnt,inc,dec]=useCounter(props.n,props.step)
  return (
    <div>
        <h1>Counter:{cnt}</h1>
        <button onClick={inc}>Increament by {props.n}</button>
        <button onClick={dec}>Decreament by {props.n}</button>
    </div>
  )
}

export default Counter;
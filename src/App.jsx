import React from 'react'
import Counter from './components/counter'

function App() {
  return (
    <div>
      <h1>Hooks</h1>
      <Counter n={2} step={10}></Counter>
      <Counter n={5} step={20}></Counter>
    </div>
  )
}

export default App
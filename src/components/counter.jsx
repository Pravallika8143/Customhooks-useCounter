

import React from 'react'
import { useCounter } from '../hooks/useCounter'

function Counter(props) {
  const [cnt, inc, dec] = useCounter(props.n, props.step)

  const containerStyle = {
    textAlign: 'center',
    padding: '16px',
  }

  const countStyle = {
    fontSize: '22px',
    fontWeight: '600',
    marginBottom: '16px',
    color: '#111827',
  }

  const buttonGroupStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '12px',
  }

  const incButtonStyle = {
    padding: '10px 16px',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#23cf23ff',
    color: '#f3ececff',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
  }

  const decButtonStyle = {
    ...incButtonStyle,
    backgroundColor: '#f30c0cff',
  }

  return (
    <div style={containerStyle}>
      <h1 style={countStyle}>Counter: {cnt}</h1>

      <div style={buttonGroupStyle}>
        <button style={incButtonStyle} onClick={inc}>
          Increment by {props.step}
        </button>

        <button style={decButtonStyle} onClick={dec}>
          Decrement by {props.step}
        </button>
      </div>
    </div>
  )
}

export default Counter;

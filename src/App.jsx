import React from 'react'
import Counter from './components/counter'
import Todolist from './components/todolist'

function App() {
  const containerStyle = {
    minHeight: '100vh',
    backgroundColor: '#f1f3f8ff',
    padding: '40px 16px',
    fontFamily: 'Inter, Arial, sans-serif',
  }

  const cardStyle = {
    maxWidth: '800px',
    margin: '0 auto',
    backgroundColor: '#f8fbfdff',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
  }

  const titleStyle = {
    textAlign: 'center',
    fontSize: '30px',
    fontWeight: '600',
    marginBottom: '32px',
    color: '#081f52ff',
  }

  const sectionStyle = {
    padding: '16px',
    borderRadius: '10px',
    backgroundColor: '#f0ecf1ff',
    border: '1px solid #e5e7eb',
  }

  const counterWrapperStyle = {
    display: 'flex',
    gap: '16px',
    justifyContent: 'space-between',
    marginBottom: '24px',
  }

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>Hooks</h1>
        <div style={counterWrapperStyle}>
          <div style={sectionStyle}>
            <Counter n={2} step={10} />
          </div>
          <div style={sectionStyle}>
            <Counter n={5} step={20} />
          </div>
        </div>
        <div style={sectionStyle}>
          <Todolist />
        </div>
      </div>
    </div>
  )
}

export default App;
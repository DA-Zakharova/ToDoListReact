import { useState } from 'react'
import './App.css'
import notes from './notes.jpg'
import coffee from './coffee.jpg'
import { Todo } from './Todo'

function App() {

  return (
    <div className='mainBox'>
      <div className='box'>
        <img src={notes} alt="notes" width="250px"></img>
        <h1>To Do List</h1>
        <Todo />
        <img src={coffee} alt="coffee" width="150px"></img>
      </div>
    </div>
  )
}

export default App

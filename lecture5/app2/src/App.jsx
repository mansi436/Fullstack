import { useState } from 'react'
import {useCounter} from './hooks/useCounter'
function App() {
  const { count, addElement, removeElement, resetElement } = useCounter(10);

  return (
    <div>
      <button onClick={addElement}>Add</button>
      <button onClick={removeElement}>Remove</button>
      <button onClick={resetElement}>Reset</button>
      <h2>Counter: {count}</h2>
    </div>
  )
}

export default App

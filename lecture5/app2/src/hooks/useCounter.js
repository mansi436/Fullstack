import { useState } from 'react'

function useCounter() {
  const[counter,setCount]= useState(10);
  const addElement = () => {
    setCount(count + 1);
  }
  const removeElement = () => {
    setCount(count - 1);
  }
  const resetElement = () => {
    setCount(0);
  }

  return (
    count,addElement,removeElement,resetElement
  )
}

export default useCounter

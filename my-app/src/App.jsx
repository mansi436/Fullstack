import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [counter,setCounter]= useState(10);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    let timer = null;
    if (running) {
      timer = setInterval(() => {
        setCounter((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (timer !== null) {
        clearInterval(timer);
      }
    };
  }, [running]);

  const startButton = () => {
    setRunning(true);
  }
  const stopButton = () => {
    setRunning(false);
  }
  const resetButton = () => {
    setCounter(0);
    setRunning(false);
  }

  return (
    <>

    <h2>counter {counter}</h2>
    <button onClick={startButton}>start</button>
    <button onClick={stopButton}>stop</button>
    <button onClick={resetButton}>reset</button>
    </>
  )
}

export default App

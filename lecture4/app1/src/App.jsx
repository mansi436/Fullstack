import { useState } from 'react';


function App() {
  const [colour,setColour ] = useState("white")
  

  return (
    <>
    <div style={{ backgroundColor: colour }}>
    
    <button onClick={() => setColour("blue")}>Blue</button>
    <button onClick={() => setColour("red")}>Red</button>
    <button onClick={() => setColour("green")}>Green</button>
    </div>  
    </>
  )
}

export default App

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import myImage from './assets/PressStart2P.png'
import otherImages1 from './assets/lmy.png'
import otherImages2 from './assets/omoridrawing.png'
import otherImages3 from './assets/krisandraisel.png'
// ...existing code...

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Devs Marketing Team Trial Poster!!!</h1>
      <img src={myImage} alt="My Trial Poster" width={500} />
      <h1>Other things I have done</h1>
      <img src={otherImages1} alt="My Trial Poster" width={1000} />
      <img src={otherImages2} alt="My Trial Poster" width={1000} />
      <img src={otherImages3} alt="My Trial Poster" width={1000} />
      <h1>Thanks for looking through my website i put together at 3am</h1>
      <div className="card">
      </div>
    </>
  )
}

export default App

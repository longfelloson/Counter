import { useState } from "react"
import IncreaseButton from "./components/buttons/IncreaseButton"
import DecreaseButton from "./components/buttons/DecreaseButton"
import "./components/buttons/buttons.css"

const App = () => {
  const [count, setCount] = useState(0)

  function onClickIncrease() {
    setCount(prevCount => prevCount + 1)
  }

  function onClickDecrease() {
    setCount(prevCount => prevCount - 1)
  }

  return (
    <div id="counter">
      <span>{count}</span>
      <IncreaseButton onClick={onClickIncrease}/>
      <DecreaseButton onClick={onClickDecrease}/>
    </div>
  )
}

export default App

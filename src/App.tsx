import { useState } from "react"
import IncreaseButton from "./components/IncreaseButton"

const App = () => {
  const [count, setCount] = useState(0)

  function onClickIncrease() {
    setCount(prevCount => prevCount + 1)
  }

  return (
    <div id="counter">
      <span>{count}</span>
      <IncreaseButton onClick={onClickIncrease}/>
    </div>
  )
}

export default App

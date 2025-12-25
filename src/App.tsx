import { useState } from "react"

const App = () => {
  const [count, setCount] = useState(0)

  return (
    <div>
      <span>{count}</span>
    </div>
  )
}

export default App

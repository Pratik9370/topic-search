import { useState } from 'react'
import './App.css'
import TopicSearch from './components/TopicSearch'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <TopicSearch />
    </>
  )
}

export default App

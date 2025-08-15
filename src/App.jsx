import { TestItem } from './TestItem/TestItem'
import { question } from './TestItem/question'
import './App.css'

function App() {

  return (
    <TestItem question={question.value} answers={question.answers}/>
  )
}

export default App

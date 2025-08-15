import "./TestItem.css"
import { Answer } from "./Answer"
import { useRef, useState } from "react"

export function TestItem({question, answers}) {
  const [chosenAnswer, setChosenAnswer] = useState(null)
  const [isAnswerSent, setIsAnswerSent] = useState(false)

  const sendButtonRef = useRef()

  return (
    <div className={"test-item"}>
      <h2 className={"test-item__question"}>{question}</h2>

      <ul className={"test-item__answers"}>
        {answers.map((answer, index) => <Answer key={index} answer={answer.value} isChosen={chosenAnswer === answer.value} setChosenAnswer={setChosenAnswer} isCorrect={isAnswerSent ? answer.isCorrect : null} isActive={!isAnswerSent} />)}
      </ul>

      <button ref={sendButtonRef} className={"test-item__send-button"} onClick={() => {
        if (chosenAnswer !== null) {
          sendButtonRef.current.classList.add("animation-pulsation-small")
          setIsAnswerSent(true)
        }
      }}>Send Answer</button>
    </div>
  )
}
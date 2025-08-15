import { memo } from "react"

export const Answer = memo(

  function Answer({ answer, isChosen, setChosenAnswer, isCorrect, isActive}) {
    let className = "test-item__answer"

    if (isChosen === true) {
      className += " chosen"
    }

    if (isCorrect === true) {
      className += " correct"
    }

    if (isCorrect === false) {
      className += " incorrect"
    }

    if (isActive === false) {

      if(isChosen === true) {
        className += " inactive"
      } else {
        className = "test-item__answer inactive"
      }

    }

    return (
      <li className={className}>
        <button type={"button"} onClick={() => {

          if (isActive === true) {
            setChosenAnswer(answer)
          }

        }}>
          {answer}
        </button>
      </li>
    )
  }

)
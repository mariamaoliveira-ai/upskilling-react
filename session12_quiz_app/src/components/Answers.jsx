import { useRef } from 'react';

export default function Answers({ answers, selectedAnswer, answerState, onSelectAnswer }) {
  const shuffledAnswers = useRef();

  if (!shuffledAnswers.current) {
    shuffledAnswers.current = [...answers].sort(() => Math.random() - 0.5);
  }

  return (
    <ul id="answers">
      {shuffledAnswers.current.map((answer) => {
        const isSelected = selectedAnswer === answer;
        let cssClass = '';
        if (isSelected) {
          cssClass = answerState === 'answered' ? 'selected' : answerState;
        }
        return (
          <li key={answer} className="answer">
            <button onClick={() => onSelectAnswer(answer)} className={cssClass} disabled={answerState === 'correct' || answerState === 'wrong'}>
              {answer}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
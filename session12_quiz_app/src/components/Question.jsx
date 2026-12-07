import { useState, useEffect } from 'react';
import QuestionTime from './QuestionTime';
import Answers from './Answers';
import questions from '../questions.js';

export default function Question({
  questionIndex,
  onSelectAnswer,
  onSkipAnswer,
}) {

  const [answer, setAnswer] = useState({
    selectedAnswer: '',
    isCorrect: null
  });

  const { selectedAnswer, isCorrect } = answer;

  useEffect(() => {
    if (!selectedAnswer) return;
    const correctId = setTimeout(() => {
      setAnswer({
        selectedAnswer,
        isCorrect: questions[questionIndex].answers[0] === selectedAnswer,
      });
    }, 1000);
    const nextId = setTimeout(() => onSelectAnswer(selectedAnswer), 2000);
    return () => {
      clearTimeout(correctId);
      clearTimeout(nextId);
    };
  }, [selectedAnswer, questionIndex, onSelectAnswer]);

  function handleSelectAnswer(selected) {
    if (answer.selectedAnswer) return;
    setAnswer({ selectedAnswer: selected, isCorrect: null });
  }

  let answerState = '';
  if (selectedAnswer && isCorrect !== null) {
    answerState = isCorrect ? 'correct' : 'wrong';
  } else if (selectedAnswer) {
    answerState = 'answered';
  }

  return (
    <div id="question">
      <QuestionTime timeout={10000} onTimeout={onSkipAnswer} paused={!!selectedAnswer} />
      <h2>{questions[questionIndex].text}</h2>
      <Answers
        answers={questions[questionIndex].answers}
        selectedAnswer={answer.selectedAnswer}
        answerState={answerState}
        onSelectAnswer={handleSelectAnswer}
      />
    </div>
  );
}

import { useState } from 'react';
import QUESTION from '../questions.js';
import quizCompleteImage from '../assets/quiz-complete.png';

export default function Quiz() {

    const [userAnswers, setUserAnswers] = useState([]);

    const activeQuestionIndex = userAnswers.length;
    const isQuizFinished = activeQuestionIndex === QUESTION.length;

    function handleSelectAnswer(selectedAnswer) {
        setUserAnswers((prevUserAnswers) => [...prevUserAnswers, selectedAnswer]);
    }

    if (isQuizFinished) {
        return (
            <div id="summary">
                <img src={quizCompleteImage} alt="Quiz Complete" />
                <h2>Quiz Finished!</h2>
            </div>
        );
    }

    const suffledAnswers = QUESTION[activeQuestionIndex].answers.sort(() => Math.random() - 0.5);
    return (
        <div id="quiz">
            <div id="question">
                <h2>{QUESTION[activeQuestionIndex].text}</h2>
                <ul id="answers">
                    {suffledAnswers.map((answer) => (
                        <li key={answer} className="answer"><button onClick={() => handleSelectAnswer(answer)}>{answer}</button></li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
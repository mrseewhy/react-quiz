import React, { useState } from "react";

interface QuizQuestion {
  question: string;
  options: string[];
  answer: string;
}

// Static source data — outside, constant, stable reference
const QUESTION_BANK: readonly QuizQuestion[] = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    answer: "Paris",
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Saturn"],
    answer: "Mars",
  },
  {
    question: "Who wrote 'To Kill a Mockingbird'?",
    options: [
      "Harper Lee",
      "Mark Twain",
      "Ernest Hemingway",
      "F. Scott Fitzgerald",
    ],
    answer: "Harper Lee",
  },
] as const;

const Quiz = () => {
  const [selections, setSelections] = useState<Record<number, string>>({});
  const [submitQuiz, setSubmitQuiz] = useState(false);
  const [score, setScore] = useState(0);

  const handleOptionSelect = (option: string, index: number) => {
    setSelections((prev) => ({ ...prev, [index]: option }));
  };

  const handleSubmit = () => {
    for (const [index, selection] of Object.entries(selections)) {
      setSubmitQuiz(true);
      if (selection === QUESTION_BANK[Number(index)].answer) {
        setScore((prev) => prev + 10);
      }
    }

    setTimeout(() => {
      setSubmitQuiz(false);
      setScore(0);
      setSelections({});
    }, 5000);
  };

  return (
    <div className="w-11/12  mx-auto mt-8">
      {submitQuiz && (
        <div className="bg-gray-800 text-white h-24 rounded-lg p-2 flex flex-col justify-center items-center text-xs">
          <div className=" text-center flex items-center justify-center font-bold text-xl">
            Your Score: {score ?? 0}
          </div>
          <p>Each question is worth 10 points.</p>
        </div>
      )}

      {QUESTION_BANK.map((question, index) => (
        <div className="mt-8" key={index}>
          <h2 className="text-center mb-2 text-xl font-bold">
            Question {index + 1}
          </h2>
          <p> {question.question}</p>
          <div className=" text-sm  mt-2 space-y-2">
            {question.options.map((option, optionIndex) => (
              <span className=" flex items-center " key={optionIndex}>
                <button
                  onClick={() => handleOptionSelect(option, index)}
                  className={` w-full p-2 text-left rounded-lg cursor-pointer ${
                    selections[index] === option
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200 hover:bg-gray-300"
                  }`}
                >
                  {option}
                </button>
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <p className="text-sm mt-2">
              Option Selected: {selections[index] ?? "None"}
            </p>
            <p
              className={
                selections[index] != null
                  ? selections[index] === question.answer
                    ? "text-sm mt-2 text-green-800 font-medium"
                    : "text-sm mt-2 text-red-800 font-medium"
                  : "text-sm mt-2 text-gray-600"
              }
            >
              {selections[index] &&
                submitQuiz &&
                ` (${
                  selections[index] === question.answer ? "correct" : "wrong"
                })`}
            </p>
          </div>
        </div>
      ))}
      <div>
        <button
          onClick={handleSubmit}
          className="mt-6 w-full bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600"
        >
          {submitQuiz ? "Submitting..." : "Submit Quiz"}
        </button>
      </div>

      <div className="flex items-center justify-between text-sm mt-12 mb-8">
        <button className="mt-6 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
          {`<< prev`}
        </button>
        <button className="mt-6 ml-4 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600">
          {`next >>`}
        </button>
      </div>
    </div>
  );
};

export default Quiz;

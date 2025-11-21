
import React, { useState } from 'react';
import { CheckCircle, XCircle, HelpCircle, ArrowRight, RefreshCw } from 'lucide-react';
import { QuizQuestion } from '../data/courseData';

interface QuizCardProps {
  questions: QuizQuestion[];
}

const QuizCard: React.FC<QuizCardProps> = ({ questions }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];

  const handleOptionSelect = (index: number) => {
    if (selectedOption !== null) return; // Prevent changing answer
    setSelectedOption(index);
    setShowExplanation(true);
    if (index === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRetry = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setShowExplanation(false);
    setScore(0);
    setQuizCompleted(false);
  };

  if (quizCompleted) {
    return (
      <div className="bg-white rounded-xl shadow-lg border border-indigo-100 overflow-hidden p-8 text-center">
        <div className="mb-6">
          <div className="inline-flex items-center justify-center p-4 bg-indigo-100 rounded-full mb-4">
            <CheckCircle className="h-12 w-12 text-indigo-600" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900">Module Quiz Completed!</h3>
          <p className="text-slate-600 mt-2">
            You scored <span className="font-bold text-indigo-600 text-xl">{score} / {questions.length}</span>
          </p>
        </div>
        
        <div className="space-y-3">
            <p className="text-sm text-slate-500 mb-6">
                {score === questions.length 
                    ? "Perfect score! You've mastered this module." 
                    : "Good effort! Review the module materials to get a perfect score next time."}
            </p>
            <button 
                onClick={handleRetry}
                className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
            >
                <RefreshCw className="h-5 w-5 mr-2" />
                Retry Quiz
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="bg-slate-900 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-indigo-400" />
          <span className="font-bold text-white tracking-wide">Knowledge Check</span>
        </div>
        <span className="text-slate-400 text-sm font-medium">
          Question {currentQuestionIndex + 1} of {questions.length}
        </span>
      </div>

      {/* Content */}
      <div className="p-6 sm:p-8">
        {/* Scenario / Mini Case */}
        {currentQuestion.scenario && (
          <div className="mb-6 bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-r-lg">
            <span className="block text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">Scenario</span>
            <p className="text-slate-800 font-medium text-lg leading-relaxed">
              {currentQuestion.scenario}
            </p>
          </div>
        )}

        <h3 className="text-lg text-slate-900 font-semibold mb-6">
          {currentQuestion.question}
        </h3>

        {/* Options */}
        <div className="space-y-3">
          {currentQuestion.options.map((option, index) => {
            let optionClass = "w-full text-left p-4 rounded-lg border-2 transition-all duration-200 font-medium flex justify-between items-center ";
            
            if (selectedOption === null) {
              optionClass += "border-slate-200 hover:border-indigo-300 hover:bg-slate-50 text-slate-700";
            } else {
              if (index === currentQuestion.correctAnswer) {
                optionClass += "border-green-500 bg-green-50 text-green-800";
              } else if (index === selectedOption) {
                optionClass += "border-red-500 bg-red-50 text-red-800";
              } else {
                optionClass += "border-slate-100 text-slate-400 opacity-50";
              }
            }

            return (
              <button
                key={index}
                onClick={() => handleOptionSelect(index)}
                disabled={selectedOption !== null}
                className={optionClass}
              >
                <span>{option}</span>
                {selectedOption !== null && index === currentQuestion.correctAnswer && (
                  <CheckCircle className="h-5 w-5 text-green-600" />
                )}
                {selectedOption !== null && index === selectedOption && index !== currentQuestion.correctAnswer && (
                  <XCircle className="h-5 w-5 text-red-600" />
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation & Next Button */}
        {showExplanation && (
          <div className="mt-8 animate-fade-in">
            <div className={`p-5 rounded-lg border ${selectedOption === currentQuestion.correctAnswer ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
              <h4 className={`font-bold mb-2 ${selectedOption === currentQuestion.correctAnswer ? 'text-green-800' : 'text-red-800'}`}>
                {selectedOption === currentQuestion.correctAnswer ? 'Correct!' : 'Incorrect'}
              </h4>
              <p className="text-slate-700 leading-relaxed">
                {currentQuestion.explanation}
              </p>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={handleNext}
                className="flex items-center px-6 py-3 bg-slate-900 text-white font-semibold rounded-lg hover:bg-slate-800 transition-all hover:translate-x-1"
              >
                {currentQuestionIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizCard;
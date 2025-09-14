import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import MyButton from "../ui/MyButton/MyButton.jsx";

const TestContent = ({ words }) => {
    const [questions, setQuestions] = useState([]);
    const [current, setCurrent] = useState(0);
    const [selected, setSelected] = useState(null);
    const [score, setScore] = useState(0);
    const [finished, setFinished] = useState(false);

    useEffect(() => {
        if (!words || words.length < 4) return;

        const shuffled = words.sort(() => 0.5 - Math.random());
        const qs = shuffled.slice(0, 5).map((word) => {
            const wrongs = words
                .filter((w) => w.tt !== word.tt)
                .sort(() => 0.5 - Math.random())
                .slice(0, 3)
                .map((w) => w.ru);

            const options = [...wrongs, word.ru].sort(() => 0.5 - Math.random());

            return {
                tt: word.tt,
                correct: word.ru,
                options,
            };
        });

        setQuestions(qs);
    }, [words]);

    const handleSelect = (option) => {
        setSelected(option);
        if (option === questions[current].correct) setScore((s) => s + 1);
    };

    const nextQuestion = () => {
        setSelected(null);
        if (current < questions.length - 1) setCurrent((c) => c + 1);
        else setFinished(true);
    };

    if (!questions.length)
        return (
            <p className="text-white text-center mt-10">
                Слов недостаточно для теста 😅
            </p>
        );

    if (finished) {
        return (
            <div className="text-center text-white mt-20">
                <h2 className="text-3xl mb-4">Тест завершён!</h2>
                <p className="text-xl mb-10">
                    Ваш результат: {score} / {questions.length}
                </p>
                <div className="h-4 w-full max-w-[400px] mx-auto bg-gray-200 rounded-xl overflow-hidden mb-8">
                    <div
                        className="h-full bg-green-500 transition-all"
                        style={{ width: `${(score / questions.length) * 100}%` }}
                    />
                </div>
                <Link to="/dictionary">
                    <MyButton>Вернуться обратно</MyButton>
                </Link>
            </div>
        );
    }

    const q = questions[current];
    const progress = ((current + 1) / questions.length) * 100;

    return (
        <div className="max-w-[700px] mx-auto bg-white rounded-2xl p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
                <p className="text-gray-600 font-medium">
                    Вопрос {current + 1} из {questions.length}
                </p>
                <p className="text-gray-600 font-medium">Счёт: {score}</p>
            </div>

            <div className="h-3 w-full bg-gray-200 rounded-xl overflow-hidden mb-8">
                <div
                    className="h-full bg-gradient-to-r from-green-400 to-blue-500 transition-all"
                    style={{ width: `${progress}%` }}
                />
            </div>

            <h3 className="text-2xl font-bold mb-6 text-center">{q.tt}</h3>

            <div className="grid grid-cols-2 gap-4">
                {q.options.map((option, idx) => (
                    <button
                        key={idx}
                        onClick={() => handleSelect(option)}
                        disabled={selected !== null}
                        className={`py-3 px-4 rounded-xl font-medium transition text-lg shadow-md ${
                            selected
                                ? option === q.correct
                                    ? "bg-green-500 text-white"
                                    : option === selected
                                        ? "bg-red-500 text-white"
                                        : "bg-gray-100 text-gray-600"
                                : "bg-gray-50 hover:bg-gray-100"
                        }`}
                    >
                        {option}
                    </button>
                ))}
            </div>

            {selected && (
                <div className="mt-8 text-center">
                    <button
                        onClick={nextQuestion}
                        className="px-8 py-3 rounded-xl bg-blue-500 text-white text-lg font-semibold hover:bg-blue-600 transition"
                    >
                        Далее →
                    </button>
                </div>
            )}
        </div>
    );
};

export default TestContent;

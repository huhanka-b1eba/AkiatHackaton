import React from "react";
import Questions from "../components/survey/Questions.jsx";

const interests = [
    { id: 1, label: "🎤 Пение" },
    { id: 2, label: "⚽ Футбол" },
    { id: 3, label: "🎨 Рисование" },
    { id: 4, label: "📚 Чтение" },
    { id: 5, label: "🎮 Игры" },
    { id: 6, label: "🚀 Космос" },
    { id: 7, label: "🐾 Животные" },
    { id: 8, label: "🎹 Музыка" },
    { id: 9, label: "🏞️ Природа" },
];


const Survey = () => {
    return (
        <main className="chiron--600 min-h-screen bg-gradient-to-b from-[#90BE6D] to-[#43AA8D]">
            <Questions interests={interests}/>
        </main>
    );
};

export default Survey;

import React from 'react';
import DictionaryContent from "../components/dictionary/DictionaryContent.jsx";

const words = [
    { tt: "Төлке", ru: "Лиса" },
    { tt: "Аю", ru: "Медведь" },
    { tt: "Карга", ru: "Ворона" },
    { tt: "Елга", ru: "Река" },
    { tt: "Кеше", ru: "Человек" },
    { tt: "Йорт", ru: "Дом" }
];

const Dictionary = () => {
    return (
        <main className="chiron--600 min-h-screen bg-gradient-to-b from-[#90BE6D] to-[#43AA8D]">
            <DictionaryContent words={words} />
        </main>
    );
};

export default Dictionary;

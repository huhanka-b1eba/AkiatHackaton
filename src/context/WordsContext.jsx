import { createContext, useEffect, useState } from "react";

export const WordsContext = createContext(null);

export const WordsProvider = ({ children }) => {
    const [words, setWords] = useState([]);

    // загрузка из localStorage
    useEffect(() => {
        const saved = localStorage.getItem("words");
        if (saved) {
            setWords(JSON.parse(saved));
        } else {
            const defaultWords = [
                { tt: "Төлке", ru: "Лиса" },
                { tt: "Аю", ru: "Медведь" },
                { tt: "Карга", ru: "Ворона" },
                { tt: "Елга", ru: "Река" },
                { tt: "Кеше", ru: "Человек" },
                { tt: "Йорт", ru: "Дом" },
            ];
            setWords(defaultWords);
            localStorage.setItem("words", JSON.stringify(defaultWords));
        }
    }, []);

    // сохранение при каждом изменении
    useEffect(() => {
        localStorage.setItem("words", JSON.stringify(words));
    }, [words]);

    // удобные методы
    const addWord = (word) => {
        setWords((prev) => {
            if (prev.some((w) => w.tt === word.tt)) return prev;
            return [...prev, word];
        });
    };

    const removeWord = (tt) => {
        setWords((prev) => prev.filter((w) => w.tt !== tt));
    };

    return (
        <WordsContext.Provider value={{ words, setWords, addWord, removeWord }}>
            {children}
        </WordsContext.Provider>
    );
};

import {createContext, useEffect, useState} from "react";


export const WordsContext = createContext(null);

export const WordsProvider = ({children}) => {
    const [words, setWords] = useState([]);


    useEffect(() => {
        setWords([
            { tt: "Төлке", ru: "Лиса" },
            { tt: "Аю", ru: "Медведь" },
            { tt: "Карга", ru: "Ворона" },
            { tt: "Елга", ru: "Река" },
            { tt: "Кеше", ru: "Человек" },
            { tt: "Йорт", ru: "Дом" }
        ]);
    }, []);

    return (<WordsContext.Provider value={{
            words,
            setWords
        }}>
            {children}
        </WordsContext.Provider>
    )
}


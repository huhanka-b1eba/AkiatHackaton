import React, {useContext} from 'react';
import DictionaryContent from "../components/dictionary/DictionaryContent.jsx";
import {WordsContext} from "../context/WordsContext.jsx";



const Dictionary = () => {

    const {words} = useContext(WordsContext);
    console.log(words)

    return (
        <main className="chiron--600 min-h-screen bg-gradient-to-b from-[#90BE6D] to-[#43AA8D]">
            <DictionaryContent words={words} />
        </main>
    );
};

export default Dictionary;

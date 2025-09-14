import React, {useContext} from 'react';
import TestContent from "../components/test/TestContent.jsx";
import {WordsContext} from "../context/WordsContext.jsx";
import MyButton from "../components/ui/MyButton/MyButton.jsx";

const Test = () => {
    const { words } = useContext(WordsContext);

    return (
        <main className="chiron--600  bg-gradient-to-b from-[#90BE6D] to-[#43AA8D]">
            <section className="flex min-h-screen justify-center items-center w-full">
                <TestContent words={words}/>

            </section>
        </main>
    );
};

export default Test;
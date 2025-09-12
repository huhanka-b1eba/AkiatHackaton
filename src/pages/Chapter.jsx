import React from 'react';
import chapter from '../assets/chapter.png';
import MyButton from "../components/ui/MyButton/MyButton.jsx";
import ChapterContent from "../components/chapter/ChapterContent.jsx";

const Chapter = () => {
    return (
        <main className="chiron--600 min-h-screen bg-gradient-to-b from-[#90BE6D] to-[#43AA8D]">
            <ChapterContent />
        </main>
    );
};

export default Chapter;
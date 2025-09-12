import React from 'react';
import chapter from '../assets/chapter.png';
import MyButton from "../components/ui/MyButton/MyButton.jsx";

const Chapter = () => {
    return (
        <main className="chiron--600 min-h-screen bg-gradient-to-b from-[#90BE6D] to-[#43AA8D]">
            <section className="py-20">
                <h2 className="chiron--600 text-white text-[48px] text-center mb-5">Глава 1</h2>
                <div className="flex flex-col items-center bg-white rounded-[35px] w-fit p-15 mx-auto">
                    <img className="max-w-[800px]" src={chapter} alt="Картина"/>
                    <p className="max-w-[800px] text-center mt-[40px]">Меган Төлке бросила взгляд в сторону... Яркое солнце вышло из-за туч и озарило ее милое прелестное личико, подчеркивая его черты. Её глаза были наполнены надеждой что все можно исправить... Но было уже поздно - KainarSalyamTeam делает новеллу</p>
                    <div className="flex justify-center gap-7 mt-[40px]">
                        <MyButton>Назад</MyButton>
                        <MyButton>Словарь</MyButton>
                        <MyButton>Далее</MyButton>
                    </div>
                </div>
            </section>

        </main>
    );
};

export default Chapter;
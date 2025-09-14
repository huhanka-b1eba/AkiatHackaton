import React, { useState, useEffect } from 'react';
import leaves from "../../assets/decoration/leaves.png";
import wave from "../../assets/decoration/wave.png";
import arrow from "../../assets/arrow.png";
import sound from "../../assets/sound.png";
import {Link, useNavigate} from "react-router-dom";
import SoundService from "../api/service/SoundService.js";
import echpochmakIcon from "../../assets/loader.png"; // маленький иконка для прогресса
import { useLocation } from "react-router-dom";

const TOTAL_WORDS = 1000;

const DictionaryContent = ({ words }) => {
    const location = useLocation();
    const { fromFinishedStory } = location.state || {};
    const navigate = useNavigate();
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        setProgress(Math.min(100, Math.floor((words.length / TOTAL_WORDS) * 100)));
    }, [words]);

    const playSound = async (word) => {
        try {
            const resp = await SoundService.getSound(word);
            if (resp?.wav_base64) {
                const audioBlob = new Blob(
                    [Uint8Array.from(atob(resp.wav_base64), c => c.charCodeAt(0))],
                    { type: "audio/wav" }
                );
                const url = URL.createObjectURL(audioBlob);
                const audio = new Audio(url);
                audio.play();
            }
        } catch (err) {
            console.error("Ошибка воспроизведения:", err);
        }
    };

    const canTakeTest = words.length > 0 && words.length % 22 === 0;

    return (
        <section className="py-15 relative">
            <div className="decoration">
                <img className="absolute top-20 right-0 rotate-45 scale-75" src={leaves} alt="Декорация"/>
            </div>

            <div className="max-w-[1200px] mx-auto">
                <div className="flex justify-between items-center">
                    <button
                        onClick={() => {
                            if (fromFinishedStory) {
                                navigate("/survey");
                            } else {
                                navigate(-1);
                            }
                        }}
                        className="bg-white flex items-center gap-3 rounded-[25px] py-3 px-7 mb-6
           cursor-pointer transition-all duration-150 hover:opacity-75 shadow-md"
                    >
                        <img src={arrow} alt="Назад" className="w-5 h-5" />
                        <span className="text-[18px] font-medium text-[#333]">Назад</span>
                    </button>

                    <Link to={"/"}>
                        <button
                            className="bg-white flex items-center gap-3 rounded-[25px] py-3 px-7 mb-10
                                   cursor-pointer transition-all duration-150 hover:opacity-75 shadow-md"
                        >
                            <span className="text-[18px] font-medium text-[#333]">В главное меню</span>
                        </button>
                    </Link>
                </div>


                {/* Прогресс бар с эчпочмаком */}
                <div className="mb-6 relative">
                    <div className="bg-white rounded-full w-full h-12 shadow-inner overflow-hidden relative">
                        {/* Заливка */}
                        <div
                            className="bg-yellow-400 h-full transition-all duration-500"
                            style={{ width: `${progress}%` }}
                        ></div>
                        {/* Иконка эчпочмака */}
                        <img
                            src={echpochmakIcon}
                            alt="Эчпочмак"
                            className="w-16 h-16 absolute top-1/2 -translate-y-1/2"
                            style={{ left: `calc(${progress}% - 1.5rem)` }} // выравнивание по центру иконки
                        />
                    </div>
                    <p className="text-white mt-2 text-center chiron--400">
                        {words.length} из {TOTAL_WORDS} слов выучено ({progress}%)
                    </p>

                    {/* Кнопка теста */}
                    <div className="mt-8 text-center">
                        <button
                            className={`px-6 py-3 rounded-xl font-medium transition
                                    ${canTakeTest ? "bg-blue-500 hover:bg-blue-600 text-white cursor-pointer" : "bg-gray-400 text-gray-200 cursor-not-allowed"}`}
                            onClick={() => canTakeTest && navigate("/test")}
                        >
                            Пройти тест по словарю
                        </button>
                    </div>

                    {/* Награды каждые 100 слов */}
                    {words.length > 0 && words.length % 100 === 0 && (
                        <div className="mt-4 text-center text-yellow-300 font-bold text-lg animate-bounce">
                            🎉 Поздравляем! Награда за {words.length} слов!
                        </div>
                    )}
                </div>

                <h2 className="chiron--600 text-white text-[48px] text-center mb-7">Словарь</h2>
                <img className="scale-60 mx-auto mb-10" src={wave} alt="Волна" />

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {words.map((word, idx) => (
                        <div
                            key={idx}
                            className="py-3 px-6 flex items-center bg-white rounded-[30px] gap-3 shadow-md hover:shadow-lg transition"
                        >
                            <button
                                className="cursor-pointer w-8 h-8 flex items-center justify-center"
                                onClick={() => playSound(word.tt)}
                            >
                                <img src={sound} alt="Включить звук" className="w-full h-full" />
                            </button>
                            <span className="text-[18px]">
                                {word.tt} — {word.ru}
                            </span>
                        </div>
                    ))}
                </div>


            </div>
        </section>
    );
};

export default DictionaryContent;

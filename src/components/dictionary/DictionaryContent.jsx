import React from 'react';
import leaves from "../../assets/decoration/leaves.png";
import echpochmak from "../../assets/decoration/echpochmak.png";
import book from "../../assets/decoration/book.png";
import { useNavigate } from "react-router-dom";
import arrow from "../../assets/arrow.png";
import wave from "../../assets/decoration/wave.png";
import sound from "../../assets/sound.png";

const DictionaryContent = ({ words }) => {
    const navigate = useNavigate();

    return (
        <section className="py-15">
            <div className="decoration">
                <img className="absolute top-20 right-0 rotate-45 scale-75" src={leaves} alt="Декорация"/>
                <img className="absolute top-20 left-0  scale-50" src={echpochmak} alt="Декорация"/>
                <img className="absolute top-[30%] left-[60%] scale-20" src={book} alt="Декорация"/>
            </div>

            <div className="max-w-[1200px] mx-auto">
                <button
                    onClick={() => navigate(-1)} // вернёт на предыдущую страницу (глава сказки)
                    className="bg-white flex items-center gap-3 rounded-[25px] py-3 px-7 mb-10
                               cursor-pointer transition-all duration-150 hover:opacity-75 shadow-md"
                >
                    <img src={arrow} alt="Назад" className="w-5 h-5" />
                    <span className="text-[18px] font-medium text-[#333]">Назад</span>
                </button>

                <h2 className="chiron--600 text-white text-[48px] text-center mb-7">Словарь</h2>
                <img className="scale-60 mx-auto mb-10" src={wave} alt="Волна" />

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {words.map((word, idx) => (
                        <div
                            key={idx}
                            className="py-3 px-6 flex items-center bg-white rounded-[30px] gap-3 shadow-md hover:shadow-lg transition"
                        >
                            <button className="w-8 h-8 flex items-center justify-center">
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

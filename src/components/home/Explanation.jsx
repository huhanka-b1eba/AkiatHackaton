import React from 'react';
import question from '../../assets/decoration/question.png'
import wave from "../../assets/decoration/wave.png";
import chackchack from "../../assets/decoration/chackchack.png";
import tubetey from "../../assets/decoration/tubetey.png";
import expPhone from '../../assets/exp-phone.jpg';

const Explanation = () => {
    const numberStyle =
        "bg-white text-[#111] font-bold flex items-center justify-center " +
        "w-[55px] h-[55px] rounded-[15px] shadow-md text-[22px]";
    const numberTextStyle =
        "text-white ml-[20px] text-[20px] nunito--400";

    return (
        <section className="min-h-screen px-6 py-16 relative">

            <div className="decoration">
                <img className="absolute rotate-90 scale-75 top-[50%] right-[60%]" src={wave} alt="Декорация"/>
                <img className="absolute scale-30 top-30 right-0 z-40" src={chackchack} alt=""/>
            </div>

            <div className="max-w-[1100px] mx-auto">
                <div className="flex items-center justify-center">
                    <h2 className="chiron--600 text-white text-[32px] text-center">
                        Как создать әкият
                    </h2>
                    <img src={question} alt="Декорация"/>
                </div>


                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-[80px] items-center">

                    <div className="space-y-20">
                        <div className="flex items-center hover:translate-x-2 transition-transform">
                            <span className={numberStyle}>1</span>
                            <p className={numberTextStyle}>Зарегестрироваться</p>
                        </div>
                        <div className="flex translate-x-10 items-center hover:translate-x-12 transition-transform">
                            <span className={numberStyle}>2</span>
                            <p className={numberTextStyle}>Пройти анкету</p>
                        </div>
                        <div className="flex translate-x-20 items-center hover:translate-x-22 transition-transform">
                            <span className={numberStyle}>3</span>
                            <p className={numberTextStyle}>Подождать, пока сказка загрузится</p>
                        </div>
                        <div className="flex translate-x-30 items-center hover:translate-x-32 transition-transform">
                            <span className={numberStyle}>4</span>
                            <p className={numberTextStyle}>Смотреть и читать әкият</p>
                        </div>
                    </div>

                    <div className="flex justify-center relative">
                        <img className="absolute scale-35 z-40 -top-70 -rotate-6 -translate-x-8" src={tubetey} alt="Тюбетей"/>
                        <div className="-rotate-6 transition-all duration-150 hover:shadow-none w-[280px] h-[500px] bg-white rounded-[25px] shadow-2xl relative overflow-hidden">
                            <div className="flex flex-col items-center justify-center h-full text-[#333] px-6">
                                <p className="text-[18px] font-semibold text-center">
                                    <img src={expPhone} alt="Телефон"/>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Explanation;

import React from 'react';
import {Link, useNavigate} from "react-router-dom";
import wave from "../../assets/decoration/wave.png";
import MyInput from "../ui/MyInput/MyInput.jsx";
import MyTextarea from "../ui/MyTextarea/MyTextarea.jsx";
import InterestsOption from "../ui/InterestsOption/InterestsOption.jsx";
import MyButton from "../ui/MyButton/MyButton.jsx";
import leaves from "../../assets/decoration/leaves.png";
import book from "../../assets/decoration/book.png";
import tubetey from "../../assets/decoration/tubetey.png";
import arrow from "../../assets/arrow.png";

const Questions = ({interests}) => {

    const navigate = useNavigate();

    const handleCreateDream = () => {
        // TODO: Сделать запрос на создание сказки
        console.log("Потом")
        navigate('/chapter');
    }

    return (
        <section className="pt-10 pb-30">

            <div className="decoration">
                <img className="absolute top-20 left-[40%] rotate-45 scale-75" src={leaves} alt="Декорация"/>
                <img className="absolute scale-30 top-[40%] left-[60%]" src={book} alt="Декорация"/>
                <img className="absolute scale-20 top-[-12%] right-[0]" src={tubetey} alt="Декорация"/>
            </div>

            <div className="max-w-[1200px] mx-auto">
                <Link to={"/"}>
                    <button
                        className="bg-white flex items-center gap-3 rounded-[25px] py-3 px-7 mb-10
                                       cursor-pointer transition-all duration-150 hover:opacity-75 shadow-md"
                    >
                        <img src={arrow} alt="Назад" className="w-5 h-5" />
                        <span className="text-[18px] font-medium text-[#333]">Назад</span>
                    </button>
                </Link>

                <h2 className="chiron--600 text-white text-[48px]">Анкета</h2>

                <img
                    className="my-20 scale-70 -translate-x-35"
                    src={wave}
                    alt="Декорация"
                />

                <div className="mb-10">
                    <MyInput placeholder="Введите имя ребенка" />
                </div>

                <div>
                    <MyTextarea placeholder="Введите начало истории..." />
                </div>

                <div className="mt-10">
                    <h2 className="chiron--600 text-white text-[30px]">
                        Выберите интересы ребенка
                    </h2>

                    <div className="flex flex-wrap gap-4 mt-10">
                        {interests.map((item) => (
                            <InterestsOption key={item.id} {...item} />
                        ))}
                    </div>
                </div>

                <div className="flex justify-center mt-14">
                    <MyButton onClick={handleCreateDream}>СОЗДАТЬ СКАЗКУ</MyButton>
                </div>
            </div>
        </section>
    );
};

export default Questions;
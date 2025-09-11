import React from 'react';
import { BookOpen, Star, Sparkles } from "lucide-react";
import question from "../../assets/decoration/question.png";
import book from "../../assets/decoration/book.png";

const Needing = () => {
    return (
        <section className="px-6 pt-16 pb-30 relative">

            <div className="decoration">
                <img className="absolute scale-20 -top-4 right-0" src={book} alt="Декорация"/>
            </div>
            <div className="max-w-[900px] mx-auto text-center">

                <div className="flex items-center justify-center">
                    <h2 className="chiron--600 text-white text-[32px] text-center">
                        Для чего это
                    </h2>
                    <img src={question} alt="Декорация"/>
                </div>

                <p className="chiron--600 text-white/90 text-[20px] leading-relaxed">
                    Мы создаём не просто истории, а уникальные <span className="text-[#F9C74F]">әкиятләр</span> для вашего ребёнка. <br/>
                    Каждая сказка учитывает его интересы, имя и характер — <br/>
                    и превращается в <span className="text-[#F9C74F]">личное приключение</span>.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center text-white hover:bg-white/10 transition">
                        <BookOpen size={40} className="text-[#F9C74F] mb-4" />
                        <h3 className="font-semibold chiron--600 mb-2">Обучение</h3>
                        <p className="text-sm text-white/80">
                            Ребёнок учит татарский язык через увлекательные истории.
                        </p>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center text-white hover:bg-white/10 transition">
                        <Star size={40} className="text-[#F9C74F] mb-4" />
                        <h3 className="font-semibold chiron--600 mb-2">Персонализация</h3>
                        <p className="text-sm text-white/80">
                            Каждая сказка подстраивается под имя, интересы и характер ребёнка.
                        </p>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center text-white hover:bg-white/10 transition">
                        <Sparkles size={40} className="text-[#F9C74F] mb-4" />
                        <h3 className="font-semibold chiron--600 mb-2">Магия</h3>
                        <p className="text-sm text-white/80">
                            Иллюстрации и сюжет делают чтение настоящим приключением.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Needing;

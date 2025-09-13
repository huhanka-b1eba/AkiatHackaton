import React, {useContext} from 'react';
import introPhoto from "../../assets/intro/intro__photo.png";
import MyButton from "../ui/MyButton/MyButton.jsx";
import leaves from "../../assets/decoration/leaves.png";
import echpochmak from "../../assets/decoration/echpochmak.png";
import wave from "../../assets/decoration/wave.png";
import { Link } from "react-router-dom";
import {AuthContext} from "../../context/AuthContext.jsx";

const Intro = () => {

    const {isAuth} = useContext(AuthContext);

    return (
        <section className="min-h-screen flex items-center justify-center px-6">

            <div className="decoration">
                <img className="absolute top-0 right-0" src={leaves} alt="Декорация"/>
                <img className="absolute top-20 left-[40%] rotate-45 scale-75" src={leaves} alt="Декорация"/>
                <img className="absolute" src={echpochmak} alt="Декорация"/>
            </div>

            <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="flex justify-center relative">
                    <img
                        className="max-w-[400px] md:max-w-[500px] w-full object-contain drop-shadow-2xl"
                        src={introPhoto}
                        alt="intro photo"
                    />
                </div>

                <div className="relative text-center md:text-left">
                    <div className="relative">
                        <h1 className="text-center arial_rounded--400 font-extrabold text-[80px] md:text-[120px] text-white relative z-10 leading-none tracking-wide">
                            AKIAT
                        </h1>
                        <h1 className="text-center arial_rounded--400 font-extrabold text-[80px] md:text-[120px] text-[#908D8D] absolute left-0 top-2 w-full leading-none tracking-wide">
                            AKIAT
                        </h1>
                    </div>
                    <img className="my-15" src={wave} alt="Декорация"/>
                    <p className="text-center text-[18px] md:text-[20px] text-white/90 chiron--400 leading-relaxed">
                        Индивидуальные истории для изучения <b>татарского</b> с <br/>
                        иллюстрациями для <b>каждого</b> ребенка
                    </p>

                    <div className="flex justify-center mt-15">
                        <Link to={isAuth ? "/survey" : "/signin"}>
                            <MyButton>
                                создать сказку
                            </MyButton>
                        </Link>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default Intro;

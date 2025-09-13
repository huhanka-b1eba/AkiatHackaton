import React from "react";
import { Link } from "react-router-dom";
import arrow from "../assets/arrow.png";

const SignUp = () => {
    return (
        <main className="chiron--600 min-h-screen bg-gradient-to-b from-[#90BE6D] to-[#43AA8D] flex flex-col">
            <section className="py-10 flex-1 flex flex-col">
                <div className="max-w-[1200px] mx-auto w-full">
                    <Link to={"/"}>
                        <button
                            className="bg-white flex items-center gap-3 rounded-[25px] py-3 px-7 mb-10
                         cursor-pointer transition-all duration-150 hover:opacity-75 shadow-md"
                        >
                            <img src={arrow} alt="Назад" className="w-5 h-5" />
                            <span className="text-[18px] font-medium text-[#333]">Назад</span>
                        </button>
                    </Link>

                    <div className="flex justify-center items-center">
                        <div className="bg-white rounded-[25px] p-10 shadow-lg w-full max-w-md">
                            <h1 className="text-2xl font-bold mb-6 text-center">Регистрация</h1>

                            <form className="flex flex-col gap-5">
                                <input
                                    type="text"
                                    placeholder="Имя"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#43AA8D] transition"
                                />
                                <input
                                    type="email"
                                    placeholder="Email"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#43AA8D] transition"
                                />
                                <input
                                    type="password"
                                    placeholder="Пароль"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#43AA8D] transition"
                                />

                                <button
                                    type="submit"
                                    className="w-full py-3 bg-[#43AA8D] text-white font-semibold rounded-lg hover:bg-[#369173] transition shadow"
                                >
                                    Зарегистрироваться
                                </button>
                            </form>

                            <p className="text-sm text-gray-600 text-center mt-6">
                                Уже есть аккаунт?{" "}
                                <Link to="/signin" className="text-[#43AA8D] hover:underline font-medium">
                                    Войти
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default SignUp;

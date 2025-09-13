import React, {useContext} from 'react';
import {Link} from "react-router-dom";
import {AuthContext} from "../../context/AuthContext.jsx";

const Header = () => {

    const {isAuth} = useContext(AuthContext);

    return (
        <div className="max-w-[1100px] mx-auto">
            <nav className="flex pt-8 justify-end">
                {
                    isAuth ? (
                        <div>
                            <ul className="flex gap-7 text-[18px] ">
                                <Link to="/dictionary">
                                    <button className="text-white cursor-pointer px-4 py-2 transition-all duration-150 rounded-full bg-white/30 hover:bg-white/50">
                                        В словарь
                                    </button>
                                </Link>
                            </ul>
                        </div>
                    ) : (
                        <ul className="flex gap-7 text-[18px] ">
                            <Link to="/signin">
                                <button className="text-white cursor-pointer px-4 py-2 transition-all duration-150 rounded-full bg-white/30 hover:bg-white/50">
                                    Войти
                                </button>
                            </Link>
                            <Link to="/signup">
                                <button className="text-white cursor-pointer px-4 py-2 transition-all duration-150 rounded-full bg-white/30 hover:bg-white/50">Зарегистрироваться</button>
                            </Link>
                        </ul>
                    )
                }

            </nav>
        </div>

    );
};

export default Header;
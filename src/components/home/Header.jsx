import React from 'react';
import {Link} from "react-router-dom";

const Header = () => {
    return (
        <div className="max-w-[1100px] mx-auto">
            <nav className="flex pt-8 justify-end">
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
            </nav>
        </div>

    );
};

export default Header;
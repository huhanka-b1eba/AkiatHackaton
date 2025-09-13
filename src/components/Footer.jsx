import logo from "../assets/logo.png";
import { Mail, Phone, Send } from "lucide-react";

const Footer = () => {
    return (
        <footer className="py-12">
            <div className="max-w-[1100px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 items-start">

                {/* Лого */}
                <div className="flex flex-col items-center md:items-start">
                    <img src={logo} alt="Логотип" className="w-[150px] mb-4 mx-auto"/>
                    <p className="text-sm">
                        © {new Date().getFullYear()} Akiat. Все права защищены.
                    </p>
                </div>

                {/* О проекте */}
                <div className="text-center md:text-left">
                    <h2 className="chiron--600 text-[20px] mb-3">
                        Akiat — сказки для каждого ребёнка
                    </h2>
                    <p className="text-sm text-white/80">
                        Һәр балага татарча әкиятләр <br/>
                        Персонализированные истории для обучения и вдохновения.
                    </p>
                </div>

                {/* Контакты */}
                <div>
                    <h3 className="chiron--600 text-[18px] mb-4">Контакты</h3>
                    <ul className="space-y-3 text-sm">
                        <li className="flex items-center gap-3">
                            <a className="flex items-center gap-3" href="mailto:flaylay256@gmail.com">
                                <Mail size={18} className="text-[#F9C74F]" />
                                <span>flaylay256@gmail.com</span>
                            </a>
                        </li>
                        <li className="flex items-center gap-3">
                            <a className="flex items-center gap-3" href="tel:+7 (963) 907-53-41">
                                <Phone size={18} className="text-[#F9C74F]" />
                                <span>+7 (963) 907-53-41</span>
                            </a>
                        </li>
                        <li>
                            <a target="_blank" className="flex items-center gap-3" href="https://t.me/huhanka_b1eba">
                                <Send size={18} className="text-[#F9C74F]" />
                                <span>Telegram</span>
                            </a>
                        </li>
                    </ul>
                </div>

            </div>
        </footer>
    );
};

export default Footer;

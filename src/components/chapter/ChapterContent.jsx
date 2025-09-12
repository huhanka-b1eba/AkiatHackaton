import React, {useEffect, useState} from 'react';
import chapter from "../../assets/chapter.png";
import MyButton from "../ui/MyButton/MyButton.jsx";
import { Link } from "react-router-dom";
import Loader from '../ui/Loader/Loader.jsx'
import leaves from "../../assets/decoration/leaves.png";
import echpochmak from "../../assets/decoration/echpochmak.png";
import book from "../../assets/decoration/book.png";
import tubetey from "../../assets/decoration/tubetey.png";

const ChapterContent = () => {

    const [isLoading, setIsLoading] = useState(true);
    const [indexActiveSaying, setIndexActiveSaying] = useState(0);
    const [dots, setDots] = useState("");

    const sayings = [
        {
            tt: "Атаңа ни кылсаң, алдыңа шул килер",
            ru: "Что сделаешь отцу — то вернётся к тебе"
        },
        {
            tt: "Ат җигелсә, арба бара",
            ru: "Если лошадь впряжена — телега поедет"
        },
        {
            tt: "Иген иккәннең ипи ашасы бар",
            ru: "Кто сеет хлеб — тот будет его есть"
        },
        {
            tt: "Эш сөйгәнне ил сөйгән",
            ru: "Кого работа любит — того любит и народ"
        },
        {
            tt: "Дуслык алтыннан кыйммәт",
            ru: "Дружба дороже золота"
        },
        {
            tt: "Белмәгәнне сорап белерсең",
            ru: "Не зная — спроси, узнаешь"
        },
        {
            tt: "Сабыр төбе — сары алтын",
            ru: "Корень терпения — жёлтое золото"
        },
        {
            tt: "Ялкауга эш юк, акыллыга вакыт юк",
            ru: "У ленивого нет работы, у умного — времени"
        },
        {
            tt: "Кем эшләми, шул ашамый",
            ru: "Кто не работает, тот не ест"
        },
        {
            tt: "Ир кешенең сүзe — бер",
            ru: "Слово мужчины — одно"
        },
        {
            tt: "Күп сөйләгән аз тыңлар",
            ru: "Кто много говорит — мало слушает"
        },
        {
            tt: "Тырышкан табар, ташка кадак кагар",
            ru: "Старательный и в камень гвоздь вобьёт"
        },
        {
            tt: "Олыны олылa, кечене кечер",
            ru: "Уважай старших, будь добр к младшим"
        },
        {
            tt: "Игелек ит тә, суга сал",
            ru: "Сделай добро и брось его в воду"
        },
        {
            tt: "Тел — йөрәк тәрҗемәче",
            ru: "Язык — переводчик сердца"
        }
    ];

    function getRandomIntInclusive(min, max) {
        return Math.floor(Math.random() * (max - min + 1) + min);
    }


    useEffect(() => {
        setIndexActiveSaying(getRandomIntInclusive(0, sayings.length - 1));

        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2000);

        const dotsInterval = setInterval(() => {
            setDots(prev => (prev.length < 3 ? prev + "." : ""));
        }, 500);

        return () => {
            clearTimeout(timer);
            clearInterval(dotsInterval);
        };
    }, []);

    if (isLoading) {
        return (
            <div className="min-h-screen flex flex-col justify-center items-center gap-6">
                <Loader/>
                <span className="text-center text-white text-[24px]">Загрузка{dots}</span>
                <div className="text-center text-white text-[20px] italic">
                    {sayings[indexActiveSaying].tt}
                </div>
                <div className="text-center text-white text-[18px] italic">
                     ({sayings[indexActiveSaying].ru})
                </div>
            </div>
        )
    } else {
        return (
            <section className="py-20 relative">

                <div className="decoration">
                    <img className="absolute top-20 right-0 rotate-45 scale-75" src={leaves} alt="Декорация"/>
                    <img className="absolute top-20 left-0  scale-50" src={echpochmak} alt="Декорация"/>
                    <img className="absolute top-[30%] left-[60%] scale-20" src={book} alt="Декорация"/>
                </div>

                <h2 className="chiron--600 text-white text-[48px] text-center mb-5">Глава 1</h2>
                <div className="flex flex-col items-center bg-white rounded-[35px] w-fit p-15 mx-auto">
                    <img className="max-w-[800px]" src={chapter} alt="Картина"/>
                    <p className="max-w-[800px] text-center mt-[40px]">Меган Төлке бросила взгляд в сторону... Яркое солнце вышло из-за туч и озарило ее милое прелестное личико, подчеркивая его черты. Её глаза были наполнены надеждой что все можно исправить... Но было уже поздно - KainarSalyamTeam делает новеллу</p>
                    <div className="flex justify-center gap-7 mt-[40px]">
                        <MyButton>Назад</MyButton>
                        <Link to="/dictionary">
                            <MyButton>Словарь</MyButton>
                        </Link>
                        <MyButton>Далее</MyButton>
                    </div>
                </div>
            </section>
        );
    }
};

export default ChapterContent;
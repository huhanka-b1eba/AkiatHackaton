import React, { useContext, useEffect, useState } from "react";
import MyButton from "../ui/MyButton/MyButton.jsx";
import {Link, useLocation, useNavigate} from "react-router-dom";
import Loader from "../ui/Loader/Loader.jsx";
import leaves from "../../assets/decoration/leaves.png";
import echpochmak from "../../assets/decoration/echpochmak.png";
import book from "../../assets/decoration/book.png";
import { LoadingContext } from "../../context/LoadingContext.jsx";
import { WordsContext } from "../../context/WordsContext.jsx";
import StoryService from "../api/service/StoryService.js";
import sound from '../../assets/sound.png';
import WordTooltip from "./WordTooltip.jsx";
import SoundService from "../api/service/SoundService.js";
import arrow from "../../assets/arrow.png";


const ChapterContent = () => {
    const [indexActiveSaying, setIndexActiveSaying] = useState(0);
    const [dots, setDots] = useState("");
    const [chapterIndex, setChapterIndex] = useState(0);

    const { isLoading, setIsLoading } = useContext(LoadingContext);
    const { words, addWord } = useContext(WordsContext);
    const { state } = useLocation();
    const { namePerson, startOfStory, selectedInterests } = state || {};
    const [story, setStory] = useState(null);
    const navigate = useNavigate();
    const { fromDictionary } = state || {};


    const sayings = [
        { tt: "Атаңа ни кылсаң, алдыңа шул килер", ru: "Что сделаешь отцу — то вернётся к тебе" },
        { tt: "Ат җигелсә, арба бара", ru: "Если лошадь впряжена — телега поедет" },
        { tt: "Иген иккәннең ипи ашасы бар", ru: "Кто сеет хлеб — тот будет его есть" },
        { tt: "Эш сөйгәнне ил сөйгән", ru: "Кого работа любит — того любит и народ" },
        { tt: "Дуслык алтыннан кыйммәт", ru: "Дружба дороже золота" },
        { tt: "Белмәгәнне сорап белерсең", ru: "Не зная — спроси, узнаешь" },
        { tt: "Сабыр төбе — сары алтын", ru: "Корень терпения — жёлтое золото" },
        { tt: "Ялкауга эш юк, акыллыга вакыт юк", ru: "У ленивого нет работы, у умного — времени" },
        { tt: "Кем эшләми, шул ашамый", ru: "Кто не работает, тот не ест" },
        { tt: "Ир кешенең сүзe — бер", ru: "Слово мужчины — одно" },
        { tt: "Күп сөйләгән аз тыңлар", ru: "Кто много говорит — мало слушает" },
        { tt: "Тырышкан табар, ташка кадак кагар", ru: "Старательный и в камень гвоздь вобьёт" },
        { tt: "Олыны олылa, кечене кечер", ru: "Уважай старших, будь добр к младшим" },
        { tt: "Игелек ит тә, суга сал", ru: "Сделай добро и брось его в воду" },
        { tt: "Тел — йөрәк тәрҗемәче", ru: "Язык — переводчик сердца" }
    ];

    useEffect(() => {
        const fetchStory = async () => {
            try {
                setIsLoading(true);
                const resp = await StoryService.createStory(
                    namePerson,
                    startOfStory,
                    selectedInterests
                );
                setStory(resp);
            } catch (err) {
                console.error("Ошибка при загрузке сказки:", err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchStory();
    }, [namePerson, startOfStory, selectedInterests, setIsLoading]);

    useEffect(() => {
        setIndexActiveSaying(getRandomIntInclusive(0, sayings.length - 1));

        const dotsInterval = setInterval(() => {
            setDots((prev) => (prev.length < 3 ? prev + "." : ""));
        }, 500);

        return () => clearInterval(dotsInterval);
    }, []);

    function getRandomIntInclusive(min, max) {
        return Math.floor(Math.random() * (max - min + 1) + min);
    }

    if (isLoading) {
        return (
            <div className="min-h-screen flex flex-col justify-center items-center gap-6">
                <Loader />
                <span className="text-center text-white text-[24px]">Загрузка{dots}</span>
                <div className="text-center text-white text-[20px] italic">
                    {sayings[indexActiveSaying].tt}
                </div>
                <div className="text-center text-white text-[18px] italic">
                    ({sayings[indexActiveSaying].ru})
                </div>
            </div>
        );
    }

    if (!story) {
        return (
            <div className="min-h-screen flex items-center justify-center text-white text-xl">
                Ошибка: история не найдена
            </div>
        );
    }


    const playSound = async (word) => {
        try {
            const resp = await SoundService.getSound(word);
            if (resp?.wav_base64) {
                const audioBlob = new Blob(
                    [Uint8Array.from(atob(resp.wav_base64), c => c.charCodeAt(0))],
                    { type: "audio/wav" }
                );
                const url = URL.createObjectURL(audioBlob);
                const audio = new Audio(url);
                audio.play();
            }
        } catch (err) {
            console.error("Ошибка воспроизведения:", err);
        }
    };


    function renderWithTooltips(text, words) {
        if (!words || Object.keys(words).length === 0) return text;

        const sortedKeys = Object.keys(words).sort((a, b) => b.length - a.length);

        const parts = [];
        let lastIndex = 0;

        const regex = new RegExp(sortedKeys.join("|"), "g");

        text.replace(regex, (match, offset) => {
            // добавляем обычный текст до найденной фразы
            if (lastIndex < offset) {
                parts.push(text.slice(lastIndex, offset));
            }
            // добавляем тултип вместо фразы
            parts.push(
                <WordTooltip
                    key={offset}
                    word={match}
                    translation={words[match]}
                    playSound={playSound}
                />
            );

            lastIndex = offset + match.length;
        });

        // добавляем хвост текста
        if (lastIndex < text.length) {
            parts.push(text.slice(lastIndex));
        }

        return parts;
    }


    const isLastChapter = chapterIndex === story.chapters.length;

    if (isLastChapter) {
        return (
            <section className="py-10 relative text-center">
                <div className="max-w-[1200px] mx-auto pb-10">
                    <Link to={"/"}>
                        <button
                            className="bg-white flex items-center gap-3 rounded-[25px] py-3 px-7 mb-10
                                   cursor-pointer transition-all duration-150 hover:opacity-75 shadow-md"
                        >
                            <img src={arrow} alt="Назад" className="w-5 h-5" />
                            <span className="text-[18px] font-medium text-[#333]">В главное меню</span>
                        </button>
                    </Link>
                </div>


                <div className="decoration">
                    <img className="absolute top-20 right-0 rotate-45 scale-75" src={leaves} alt="Декорация" />
                    <img className="absolute top-20 left-0 scale-50" src={echpochmak} alt="Декорация" />
                    <img className="absolute top-[30%] left-[60%] scale-20" src={book} alt="Декорация" />
                </div>

                <h1 className="chiron--600 text-white text-[48px] mb-10">
                    Поздравляем, {namePerson || "друг"}! 🎉
                </h1>
                <p className="text-white text-[24px] mb-10">
                    Ты прошёл всю сказку и выучил новые слова:
                </p>

                <div className="bg-white rounded-[35px] p-10 mx-auto max-w-[800px] shadow-lg">
                    {story.words && Object.keys(story.words).length > 0 ? (
                        <ul className="space-y-4 text-lg">
                            {Object.entries(story.words).map(([tt, ru], idx) => {
                                const alreadyInDict = words.some((w) => w.tt === tt);

                                return (
                                    <li
                                        key={idx}
                                        className="flex items-center justify-between gap-3 border-b pb-2"
                                    >
                                        <span className="flex gap-4 items-center">
                                            <button onClick={() => playSound(tt)}>
                                                <img src={sound} alt="play" className="w-6 h-6 cursor-pointer" />
                                            </button>
                                            <span className="font-bold">{tt}</span>
                                        </span>

                                        <span className="italic text-gray-600">{ru}</span>

                                        {!alreadyInDict && (
                                            <button
                                                onClick={() => addWord({ tt, ru })}
                                                className="ml-3 px-3 py-1 rounded-lg bg-yellow-400 hover:bg-yellow-500 transition text-sm font-medium"
                                            >
                                                Добавить
                                            </button>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    ) : (
                        <p className="text-gray-700">Слова пока не найдены 😅</p>
                    )}
                </div>


                <div className="mt-10 flex justify-center gap-6">
                    <Link to="/">
                        <MyButton>На главную</MyButton>
                    </Link>
                    <Link to="/dictionary" state={{ fromFinishedStory: true }}>
                        <MyButton>Повторить слова</MyButton>
                    </Link>
                </div>
            </section>
        );
    }

    const currentChapter = story.chapters[chapterIndex];

    return (
        <section className="py-10 relative">

            <div className="max-w-[1200px] mx-auto pb-10">
                <Link to={"/"}>
                    <button
                        className="bg-white flex items-center gap-3 rounded-[25px] py-3 px-7 mb-10
                                   cursor-pointer transition-all duration-150 hover:opacity-75 shadow-md"
                    >
                        <img src={arrow} alt="Назад" className="w-5 h-5" />
                        <span className="text-[18px] font-medium text-[#333]">В главное меню</span>
                    </button>
                </Link>
            </div>

            <div className="decoration">
                <img className="absolute top-20 right-0 rotate-45 scale-75" src={leaves} alt="Декорация" />
                <img className="absolute top-20 left-0 scale-50" src={echpochmak} alt="Декорация" />
                <img className="absolute top-[30%] left-[60%] scale-20" src={book} alt="Декорация" />
            </div>

            <h1 className="chiron--600 text-white text-[36px] text-center mb-10">{story.title}</h1>
            <h2 className="chiron--600 text-white text-[28px] text-center mb-5">
                {currentChapter.title}
            </h2>

            <div className="flex flex-col items-center bg-white rounded-[35px] w-fit p-10 mx-auto">
                {currentChapter.image && (
                    <img className="max-w-[600px] mb-6" src={currentChapter.image} alt="Иллюстрация" />
                )}
                <p className="max-w-[800px] text-center mt-[20px]">
                    {renderWithTooltips(currentChapter.plot, story.words)}
                </p>

                <div className="flex justify-center gap-7 mt-[40px]">
                    <MyButton
                        onClick={() => {
                            if (fromDictionary) {
                                navigate(-1);
                            } else {
                                if (chapterIndex === 0) navigate("/survey");
                                else setChapterIndex((prev) => prev - 1);
                            }
                        }}
                    >
                        Назад
                    </MyButton>

                    <Link to="/dictionary" state={{ fromChapter: true }}>
                        <MyButton>Словарь</MyButton>
                    </Link>
                    <MyButton
                        onClick={() => setChapterIndex((prev) => prev + 1)}
                    >
                        {chapterIndex === story.chapters.length - 1 ? "Завершить" : "Далее"}
                    </MyButton>
                </div>
            </div>
        </section>
    );
};

export default ChapterContent;

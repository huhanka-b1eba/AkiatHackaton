import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WordTooltip = ({ word, translation, onAdd, playSound }) => {
    const [open, setOpen] = useState(false);
    const modalRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (modalRef.current && !modalRef.current.contains(e.target)) {
                setOpen(false);
            }
        };
        if (open) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [open]);

    return (
        <>
      <span
          className="cursor-pointer text-yellow-600 font-semibold"
          onClick={() => setOpen(true)}
      >
        {word}
      </span>

            <AnimatePresence>
                {open && (
                    <motion.div
                        className="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            ref={modalRef}
                            className="bg-white rounded-2xl p-6 shadow-xl max-w-[500px] w-full"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 200, damping: 20 }}
                        >
                            <h2 className="text-xl font-bold mb-2">{word}</h2>
                            <p className="text-gray-700 mb-4">{translation}</p>

                            <div className="flex justify-between gap-3">
                                <button
                                    onClick={() => setOpen(false)}
                                    className="px-3 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition"
                                >
                                    Закрыть
                                </button>
                                <button
                                    onClick={() => playSound(word)}
                                    className="px-3 py-2 rounded-lg bg-green-400 hover:bg-green-500 transition font-medium"
                                >
                                    🔊 Озвучить
                                </button>
                                <button
                                    onClick={() => {
                                        if (onAdd) onAdd(word, translation);
                                        setOpen(false);
                                    }}
                                    className="px-3 py-2 rounded-lg bg-yellow-400 hover:bg-yellow-500 transition font-medium"
                                >
                                    Добавить в словарь
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default WordTooltip;

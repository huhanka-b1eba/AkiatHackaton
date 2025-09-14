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
                className="cursor-pointer text-yellow-600 font-semibold hover:text-yellow-700 transition"
                onClick={() => setOpen(true)}
            >
                {word}
            </span>

            <AnimatePresence>
                {open && (
                    <motion.div
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            ref={modalRef}
                            className="bg-white rounded-2xl p-6 shadow-2xl max-w-[500px] w-full"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 180, damping: 22 }}
                        >
                            <h2 className="text-2xl font-bold mb-3 text-gray-800">{word}</h2>
                            <p className="text-lg text-gray-600 mb-6">{translation}</p>

                            <div className="flex justify-end gap-3 flex-wrap">
                                <button
                                    onClick={() => setOpen(false)}
                                    className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition font-medium"
                                >
                                    Закрыть
                                </button>
                                <button
                                    onClick={() => playSound(word)}
                                    className="px-4 py-2 rounded-xl bg-green-500 hover:bg-green-600 text-white transition font-medium"
                                >
                                    🔊 Озвучить
                                </button>
                                <button
                                    onClick={() => {
                                        if (onAdd) onAdd(word, translation);
                                        setOpen(false);
                                    }}
                                    className="px-4 py-2 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-gray-800 transition font-medium"
                                >
                                    ➕ В словарь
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

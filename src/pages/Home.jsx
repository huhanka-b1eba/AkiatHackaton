import React from 'react';
import Intro from "../components/home/Intro.jsx";
import Explanation from "../components/home/Explanation.jsx";
import Needing from "../components/home/Needing.jsx";
import Header from "../components/home/Header.jsx";


const Home = () => {

    return (
        <main className="chiron--600 min-h-screen bg-gradient-to-b from-[#90BE6D] to-[#43AA8D]">
            <Header />
            <Intro />
            <Explanation />
            <Needing />
        </main>
    );
};

export default Home;
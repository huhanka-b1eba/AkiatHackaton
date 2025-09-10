import React from 'react';
import introPh1 from "../assets/intro/intro__photo-1.svg";
import introPh2 from "../assets/intro/intro__photo-2.svg";
import introPh3 from "../assets/intro/intro__photo-3.svg";


const Home = () => {
    return (
        <main className="min-h-screen bg-gradient-to-b from-[#90BE6D] to-[#43AA8D]">
            <section>
                <div className="max-w-[1700px] m-[0 auto]">
                    <div className="flex justify-between">
                        <div>
                            <img src={introPh1} alt="intro photo 1"/>
                            <img src={introPh2} alt="intro photo 2"/>
                            <img src={introPh3} alt="intro photo 3"/>
                        </div>
                        <div>
                            <h1 className="text-[48px] text-[#fff]">AKIAT</h1>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;
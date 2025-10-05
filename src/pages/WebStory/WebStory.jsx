import React from 'react';
import WebStories from '../../components/WebStories';
import logo from '../../../public/logo.jpg'; // logo ka path
import banner from '../../../public/webbg.jpg'; // banner image ka path

const WebStory = () => {
    return (
        <div className="bg-white text-black">
            {/* Banner Section */}
            <div className="relative w-full">
                {/* Banner Image */}
                <img
                    src={banner}
                    alt="Banner"
                    className="w-full h-64 md:h-80 object-cover"
                />

                {/* Circular Logo overlapping bottom center with shadow */}
                <div className="absolute left-1/2 transform -translate-x-1/2 -bottom-24">
                    <div className="w-40 h-40 rounded-full border-4 border-white overflow-hidden shadow-lg">
                        <img
                            src={logo}
                            alt="Logo Circle"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>

            {/* Heading under logo */}
            <div className="mt-24 text-center px-4">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                    Celebrity Visual Stories | Lifestyle Web Stories | Tech Tips & Tricks - <br /> Dainik Bhaskar
                </h1>
                {/* Description Paragraph */}
                <p className="text-gray-600 text-lg md:text-xl mt-4">
                    View the Latest Web Stories from Entertainment, Politics, Business, Lifestyle, Sports and other <br /> Sections.
                </p>

                {/* Thin black line under paragraph */}
                <div className="mt-16 w-full mx-auto h-0.25 bg-black"></div>

            </div>

            {/* Web Stories Section */}
            <div className="pt-8 px-4">
                <WebStories />
            </div>
        </div>
    );
};

export default WebStory;

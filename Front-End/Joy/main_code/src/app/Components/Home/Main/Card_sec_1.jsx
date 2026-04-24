import React from 'react';
import { FiClock, FiShield, FiTarget } from 'react-icons/fi';

const Card_sec_1 = ({ data, index }) => {
    const { value, title, description } = data;

    const rendericon = () => {
        // Keeping your if/else logic
        // Using 'currentColor' so the parent div can control the icon color
        if (index === 0) {
            return <FiTarget size={30} />;
        } else if (index === 1) {
            return <FiClock size={30} />;
        } else if (index === 2) {
            return <FiShield size={30} />;
        }
    };

    return (
        <div className="group w-full bg-white border border-gray-100 shadow-sm rounded-[2rem] p-8 transition-all duration-300 hover:shadow-xl hover:border-[#19bf82]/30 hover:-translate-y-2 cursor-pointer">
            <div className="flex flex-col space-y-5">

                {/* ICON BOX: Changes to green bg and white icon on group-hover */}
                <div className="w-fit p-4 rounded-2xl bg-[#19bf82]/10 text-[#19bf82] transition-all duration-300 group-hover:bg-[#19bf82] group-hover:text-white">
                    {rendericon()}
                </div>

                {/* VALUE */}
                <h1 className="text-4xl font-bold text-[#19bf82] tracking-tight">
                    {value}
                </h1>

                {/* TEXT CONTENT */}
                <div className="space-y-2">
                    <h2 className="text-xl font-bold text-slate-800 transition-colors duration-300 group-hover:text-[#19bf82]">
                        {title}
                    </h2>
                    <p className="text-gray-500 font-medium leading-relaxed">
                        {description}
                    </p>
                </div>

            </div>
        </div>
    );
};

export default Card_sec_1;
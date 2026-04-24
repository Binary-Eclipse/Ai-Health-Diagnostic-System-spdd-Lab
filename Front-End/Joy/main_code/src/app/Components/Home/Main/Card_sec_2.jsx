
import React from 'react';
import { CgFileDocument } from 'react-icons/cg';
import { FiPlus, FiUpload } from 'react-icons/fi';
import { TbFileAnalyticsFilled } from 'react-icons/tb';

const Card_sec_2 = ({ data, index }) => {
    const { title, description } = data;

    const rendericon = () => {
        if (index === 0) return <FiUpload color="white" size={28} />;
        if (index === 1) return <TbFileAnalyticsFilled color="white" size={28} />;
        if (index === 2) return <CgFileDocument color="white" size={28} />;
    };

    // Alignment logic: Pushes the middle card lower and outer cards higher
    

    return (
        <div className={`relative bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-gray-200/40 border border-gray-50 flex flex-col items-start text-left transition-all duration-500 hover:shadow-emerald-100/50  mx-4 my-6`}>
            
            {/* The Gradient Circle Background */}
       
            <div className="absolute top-7 left-5 w-10 h-10 bg-[#1dcab3] rounded-full flex items-center justify-center text-white ">
              <FiPlus size={20}></FiPlus>
            </div>

            {/* Icon Box with the specific Gradient */}
            <div className="relative z-10 bg-linear-to-br from-[#16bc97] via-[#16bc97] to-[#1dc270] p-5 rounded-2xl mb-8 shadow-lg shadow-emerald-200/50">
                <div className="flex items-center justify-center">
                    {rendericon()}
                </div>
            </div>

            {/* Content */}
            <div className="relative z-10">
                <h3 className="text-2xl font-extrabold text-slate-800 mb-4 tracking-tight">
                    {title}
                </h3>
                <p className="text-gray-500 leading-relaxed font-medium text-lg">
                    {description}
                </p>
            </div>
        </div>
    );
};

export default Card_sec_2;
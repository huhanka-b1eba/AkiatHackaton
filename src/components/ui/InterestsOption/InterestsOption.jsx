import React from 'react';

const InterestsOption = ({id, label}) => {
    return (
        <label
            htmlFor={`interest-${id}`}
            className="flex items-center bg-white rounded-full py-3 px-7 cursor-pointer
               transition-all hover:bg-gray-100 shadow-sm"
        >
            <input
                id={`interest-${id}`}
                type="checkbox"
                className="appearance-none w-5 h-5 rounded-md border-2 border-[#F9C74F]
                 checked:bg-[#F9C74F] checked:border-[#F9C74F] transition-colors"
            />
            <span className="ml-3">{label}</span>
        </label>
    );
};

export default InterestsOption;
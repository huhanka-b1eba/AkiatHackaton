import React from 'react';

const InterestsOption = ({ id, label }) => {
    return (
        <label
            htmlFor={`interest-${id}`}
            className="flex items-center bg-white rounded-full py-3 px-7 cursor-pointer
                       transition-all hover:bg-gray-100 shadow-sm select-none"
        >
            <input
                id={`interest-${id}`}
                type="checkbox"
                className="appearance-none w-5 h-5 rounded-md border-2 border-[#F9C74F]
                           checked:bg-[#F9C74F] checked:border-[#F9C74F] relative
                           flex-shrink-0
                           after:content-[''] after:absolute after:opacity-0 after:scale-0
                           checked:after:opacity-100 checked:after:scale-100
                           after:transition-all after:duration-200
                           after:left-1/2 after:top-1/2 after:-translate-x-1/2 after:-translate-y-1/2
                           after:text-white after:text-sm after:font-bold after:content-['✓']"
            />
            <span className="ml-3 text-gray-800">{label}</span>
        </label>
    );
};

export default InterestsOption;

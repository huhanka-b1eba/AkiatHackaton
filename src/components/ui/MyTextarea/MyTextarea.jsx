import React from 'react';

const MyTextarea = ({...props}) => {
    return (
        <textarea {...props} className="bg-white rounded-[25px] py-7 px-10 w-full placeholder:opacity-75 h-48 shadow-md" />
    );
};

export default MyTextarea;
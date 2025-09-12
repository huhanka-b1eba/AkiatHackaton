import React from 'react';

const MyInput = ({...props}) => {
    return (
        <input {...props} className="bg-white rounded-[25px] py-7 px-10 w-full placeholder:opacity-75 shadow-md"/>
    );
};

export default MyInput;
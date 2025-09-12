import React from 'react';
import loader from '../../../assets/loader.png'

const Loader = ({...props}) => {
    return (
        <div
            {...props}
            className="animate-circle w-[300px] h-[300px] bg-echpochmak bg-center bg-no-repeat bg-contain"
        />
    );
};


export default Loader;
import React from 'react';

const MyButton = ({children, className=""}) => {
    return (
        <div className={`btn-wrapper ${className}`}>
            <button className="btn-el">{children}</button>
        </div>

    );
};

export default MyButton;
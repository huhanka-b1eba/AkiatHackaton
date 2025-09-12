import React from 'react';

const MyButton = ({children, className="", ...props}) => {
    return (
        <div className={`btn-wrapper ${className}`}>
            <button {...props} className="btn-el">{children}</button>
        </div>

    );
};

export default MyButton;
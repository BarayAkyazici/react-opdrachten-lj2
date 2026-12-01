import React, { useEffect, useState } from 'react';

const Clock = () => {
    const [currentTime, setcurrentTime] = useState(new Date());
    
    useEffect(() => {
        const id = setInterval(() => {
            
        }, 1000);

        return () => clearInterval(id);
    });
    
    return ( 
        <p>{currentTime.toLocaleTimeString()}</p> 
    );
}

export default Clock;
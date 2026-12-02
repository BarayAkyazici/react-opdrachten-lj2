import { useEffect, useState } from "react";

const WelcomeMessage = () => {
    const [message, setMessage] = useState('')

    useEffect(() => {
        let currentTime  = new Date();
        let hours = currentTime.getHours();
        let newMessage = '';

        if(hours < 6){
            newMessage = 'Goedenacht';
        } else if(hours < 12){
            newMessage = 'Goedemorgen';
        } else if(hours < 18){
            newMessage = 'Goedemiddag';
        } else{
            newMessage = 'Goedenavond';
        }

        setMessage(newMessage);
    }, []);

    return ( 
        <h1>{message}</h1> 
    );
}

export default WelcomeMessage;
import { useEffect, useState } from "react";

const DayQuote  = () => {
    const quotes = [
        'Zondag: Rust is ook productiviteit.',
        'Maandag: Een nieuwe week, een nieuwe kans.',
        'Dinsdag: Kleine stappen leiden tot grote resultaten.',
        'Woensdag: Halverwege, blijf doorgaan!',
        'Donderdag: Je bent verder dan je denkt.',
        'Vrijdag: Het weekend is bijna in zicht!',
        'Zaterdag: Geniet van je vrije tijd.',
    ];
    
    let day = new Date().getDay();
    const [quote, setQuote] = useState('');

    useEffect(() =>{
        setQuote(quotes[day]);
    }, []);

    return ( 
        <h3>{quote}</h3>
    );
}

export default DayQuote ;
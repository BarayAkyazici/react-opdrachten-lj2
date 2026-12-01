import { useState } from "react";

const Book = (props) => {
    const [aantalKeerGelezen, setAantalKeerGelezen] = useState(0);
    const verhoogTeller = () =>{
        setAantalKeerGelezen(aantalKeerGelezen => aantalKeerGelezen + 1);
    }

    return ( 
        <article>
            <img src={props.image} alt={props.title} />
            <div>
                <h2>{props.title}</h2>
                <p>{props.author}</p>
                <button onClick={verhoogTeller}>Keer gelezen: {aantalKeerGelezen}</button>
            </div>
        </article>
    );
}

export default Book;
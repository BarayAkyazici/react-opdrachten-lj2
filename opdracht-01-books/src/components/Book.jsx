const Book = (props) => {
    return ( 
        <article>
            <img src={props.image} alt={props.title} />
            <div>
                <h2>{props.title}</h2>
                <p>{props.author}</p>
            </div>
        </article>
    );
}

export default Book;
import { useState } from "react";
import Book from "./Book";
import BookCounter from "./BookCounter";

const BookList = () => {
    const [books, setBooks] = useState([
        {
            id: 1,
            title: "Interesting Facts For Curious Minds",
            author: "Jordan Moore",
            image: "/images/book-1.png"
        },
        {
            id: 2,
            title: "Atomic Habits",
            author: "James Clear",
            image: "/images/book-2.png"
        },
        {
            id: 3,
            title: "Fairy Tale",
            author: "Stephen King",
            image: "/images/book-3.png"
        }
    ]);
    return ( 
        <div className="booklist">
            <BookCounter aantal={books.length}/>    
            {books.map(book => (
                <Book
                    key={book.id}
                    title={book.title}
                    author={book.author}
                    image={book.image}
                />
                ))}
        </div>
    );
};

export default BookList;
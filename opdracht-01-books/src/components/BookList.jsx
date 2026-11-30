import Book from "./Book";

const BookList = () => {
    return ( 
        <div className="BookList">
            <Book 
                title="Interesting Facts For Curious Minds"
                author="Jordan Moore"
                image="/public/images/book-1.png"
            />
            <Book 
                title="Atomic Habits"
                author="James Clear"
                image="/public/images/book-2.png"
            />
            <Book 
                title="Fairy Tale"
                author="S   tephen King"
                image="/public/images/book-3.png"
            />
        </div>
    );
}

export default BookList;
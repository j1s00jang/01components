import BookCard from "./BookCard";

const books = [
    {
        author: "by Cassio de Sousa Antonio",
        learn: "Learn More",
        website: "https://itbook.store/books/9781484212615",
        image: "https://itbook.store/img/books/9781484212615.png",
    },
    {
        author: "by Prem Kumar Ponuthorai, Jon Loeliger",
        learn: "Learn More",
        website: "https://itbook.store/books/9781492091196",
        image: "https://itbook.store/img/books/9781492091196.png",
    },
];

function BookList() {
    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
                gap: "15px",
            }}
        >
            {books.map((book, index) => (
                <BookCard
                    key={index}
                    {...book}
                />
            ))}
        </div>
    );
}

export default BookList;

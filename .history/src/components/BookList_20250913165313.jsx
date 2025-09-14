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
                gridTemplateColumns: "repeat(auto-fill, minmax(150px, 0.5fr))",
                gap: "15px",
            }}
        >
            {/* New Book Button */}
            <div
                style={{
                    width: "200px",
                    height: "300px",
                    border: "2px solid #d3d3d3",
                    borderRadius: "8px",
                    backgroundColor: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                    e.target.style.borderColor = "#a0a0a0";
                    e.target.style.backgroundColor = "#f8f8f8";
                }}
                onMouseLeave={(e) => {
                    e.target.style.borderColor = "#d3d3d3";
                    e.target.style.backgroundColor = "white";
                }}
            >
                <span
                    style={{
                        color: "#a0a0a0",
                        fontSize: "24px",
                        fontWeight: "bold",
                        fontFamily: "serif",
                    }}
                >
                    New
                </span>
            </div>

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

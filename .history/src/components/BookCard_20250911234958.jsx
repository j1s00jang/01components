function BookCard({ image, author, learnMore }) {
    return (
        <div
            style={{
                border: "1px solid #000000",
                width: "160px",
                padding: "8px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                boxSizing: "border-box",
            }}
        >
            <img
                src={image}
                alt={author}
                style={{ width: "100%", height: "auto" }}
            />
            <p>{author}</p>
            <button>Learn More!{learnMore}</button>
        </div>
    );
}

export default BookCard;

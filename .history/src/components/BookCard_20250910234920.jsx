function BookCard({ title, author, image }) {
    return (
        <div
            style={{
                border: "1px solid #000000",
                width: "160px",
                height: "250px",
            }}
        >
            <img
                src={image}
                alt={author}
                style={{ width: "100%", height: "70%" }}
            />
            <h3>{title}</h3>
            <p>{author}</p>
        </div>
    );
}

export default BookCard;

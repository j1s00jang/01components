function BookCard({ image, author, learnMore }) {
    return (
        <div
            style={{
                border: "1px solid #000000",
                width: "200px",
                height: "280px",
                display: "flex",
                flexDirection: "column",
                boxSizing: "border-box",
                overflow: "hidden",
            }}
        >
            {/* 이미지 섹션 */}
            <div
                style={{
                    height: "120px",
                    backgroundColor: "#000000",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <img
                    src={image}
                    alt={author}
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                    }}
                />
            </div>

            {/* 저자 정보 섹션 */}
            <div
                style={{
                    flex: 1,
                    backgroundColor: "#808080",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "20px",
                    textAlign: "center",
                }}
            >
                <p
                    style={{
                        color: "white",
                        fontSize: "12px",
                        margin: "0 0 8px 0",
                        fontWeight: "normal",
                    }}
                >
                    by
                </p>
                <p
                    style={{
                        color: "white",
                        fontSize: "16px",
                        margin: "0",
                        fontWeight: "bold",
                        lineHeight: "1.2",
                    }}
                >
                    {author}
                </p>
            </div>

            {/* Learn More 버튼 섹션 */}
            <div
                style={{
                    backgroundColor: "#2c3e50",
                    padding: "20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <button
                    style={{
                        backgroundColor: "transparent",
                        border: "none",
                        color: "white",
                        fontSize: "18px",
                        fontWeight: "bold",
                        cursor: "pointer",
                        textAlign: "center",
                        width: "100%",
                    }}
                >
                    Learn more
                </button>
            </div>
        </div>
    );
}

export default BookCard;

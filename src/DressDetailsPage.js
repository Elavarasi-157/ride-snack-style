import React, { useState } from "react";
import { useParams } from "react-router-dom";
import p1 from "./p1.jpg";
import p2 from "./p2.jpg";
import p3 from "./p3.jpg";
import p4 from "./p4.jpg";
import p5 from "./p5.jpg";
import p6 from "./p6.png";
import p7 from "./p7.png";
import p8 from "./p8.png";

function DressDetailsPage({ onAddToCart }) {
  const { id } = useParams();
  const dressId = parseInt(id); // ✅ Convert string to number
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [reviews, setReviews] = useState([]);
  const [deliveryDate, setDeliveryDate] = useState("");

  const allDresses = {
    1: { name: "Elegant Red", rent: 500, buy: 1500, image: p1 },
    2: { name: "Elegant Blue", rent: 550, buy: 1600, image: p2 },
    3: { name: "Elegant Gold", rent: 600, buy: 1700, image: p3 },
    4: { name: "Elegant Pink", rent: 520, buy: 1550, image: p4 },
    5: { name: "Royal Black Suit", rent: 800, buy: 2000, image: p5 },
    6: { name: "Casual Denim", rent: 400, buy: 1200, image: p6 },
    7: { name: "Ethnic Kurta", rent: 600, buy: 1500, image: p7 },
    8: { name: "Formal Grey Blazer", rent: 700, buy: 1800, image: p8 },
  };

  const dress = allDresses[dressId];

  if (!dress) {
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Dress not found</h2>;
  }

  const handleAddReview = () => {
    if (review) {
      setReviews([...reviews, { rating, text: review }]);
      setReview("");
      setRating(0);
    }
  };

  const handleAddToCart = () => {
    const item = {
      id: dressId,
      name: dress.name,
      rent: dress.rent,
      buy: dress.buy,
      deliveryDate,
    };
    onAddToCart(item);
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>{dress.name}</h2>

      <img
        src={dress.image}
        alt="Dress"
        style={{
          width: "300px",
          height: "400px",
          borderRadius: "10px",
          display: "block",
          margin: "0 auto",
          cursor: "default"
        }}
      />

      <p>Rent: ₹{dress.rent} | Buy: ₹{dress.buy}</p>

      <input
        type="date"
        value={deliveryDate}
        onChange={(e) => setDeliveryDate(e.target.value)}
        style={inputStyle}
      />
      <button onClick={handleAddToCart} style={buttonStyle}>Add to Cart</button>

      <div style={{ marginTop: "30px" }}>
        <h3>Rate & Review</h3>
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          style={inputStyle}
        >
          <option value={0}>Select Rating</option>
          {[1, 2, 3, 4, 5].map((r) => (
            <option key={r} value={r}>{r} Star</option>
          ))}
        </select>

        <textarea
          value={review}
          onChange={(e) => setReview(e.target.value)}
          placeholder="Write your review..."
          rows={4}
          style={textareaStyle}
        />

        <button onClick={handleAddReview} style={buttonStyle}>Submit Review</button>

        <div style={{ marginTop: "20px" }}>
          {reviews.map((r, i) => (
            <div key={i} style={{ marginBottom: "10px", borderBottom: "1px solid #ccc", paddingBottom: "10px" }}>
              <strong>{r.rating} Star</strong>
              <p>{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "10px",
  fontSize: "1rem",
  borderRadius: "5px",
  margin: "10px",
};

const buttonStyle = {
  padding: "10px 20px",
  fontSize: "1rem",
  borderRadius: "8px",
  backgroundColor: "#10b981",
  color: "white",
  border: "none",
  cursor: "pointer",
  marginTop: "10px",
};

const textareaStyle = {
  width: "300px",
  padding: "10px",
  fontSize: "1rem",
  borderRadius: "5px",
  marginTop: "10px",
};

export default DressDetailsPage;

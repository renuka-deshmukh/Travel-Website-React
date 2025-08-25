import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Cards = ({ place, onDelete }) => {

    const [showMore, setShowMore] = useState(false)

    const shortText = place.info.length > 100 ? place.info.substring(0, 100) + "..." : place.info;

    return (
        <div className="card shadow-lg h-100">
            <img
                src={place.image}
                alt={place.name}
                className="card-img-top"
                style={{ height: "200px", objectFit: "cover" }}
            />
            <div className="card-body d-flex flex-column">
                <h5 className="card-title">{place.name}</h5>

                <p className="card-text text-muted">
                    {showMore ? place.info : shortText}
                </p>
                <button
                    className="btn btn-link p-0 mb-2"
                    onClick={() => setShowMore(!showMore)}
                >
                    {showMore ? "Show Less" : "Show More"}
                </button>

                <button
                    onClick={() => onDelete(place.id)}
                    className="btn btn-danger mt-auto"
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default Cards;

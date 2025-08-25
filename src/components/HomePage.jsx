import React, { useState } from 'react'
import "bootstrap/dist/css/bootstrap.min.css";
import data from "../Data";
import Cards from './Cards';

const HomePage = () => {

    const [places, setPlaces] = useState(data)

    function handleDelete(id) {
        const updatedPlaces = places.filter((place) => place.id !== id);
        setPlaces(updatedPlaces);
    }
    return (
        <>
            {places.length === 0 ? (
                <div className="text-center mt-5">
                    <h1>Nothing </h1>
                    <button
                        className="btn btn-warning px-4 py-2 fw-bold shadow-lg"
                        style={{
                            fontSize: "18px",
                            letterSpacing: "1px"
                        }}
                        onClick={() => setPlaces(data)}
                    >
                        🔄 Refresh
                    </button>
                </div>
            ) : (
                <div className="container mt-5">
                    <h1 className="text-center mb-5">Plan for TOUR</h1>
                    <div className="row g-4">
                        {places.map((place) => (
                            <div key={place.id} className="col-md-4 col-sm-6">
                                <Cards place={place} onDelete={handleDelete} />
                            </div>
                        ))}
                    </div>
                </div>
            )
            }

        </>

    )
}

export default HomePage
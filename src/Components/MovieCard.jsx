import React from "react";
import StarRating from "./StarRating";

const MovieCard = ({ movie, onEdit, onDelete }) => {
  return (
    <div
      className="card card-dark h-100 border-0"
      style={{ borderRadius: "12px" }}
    >
      <div
        className="position-relative overflow-hidden"
        style={{
          height: "320px",
          borderRadius: "12px 12px 0 0",
          background: "#1c1f26",
        }}
      >
        <img
          src={movie.poster_path || ""}
          alt={movie.title}
          className="w-100"
          style={{
            height: "100%",
            objectFit: "cover",
            display: movie.poster_path ? "block" : "none",
          }}
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
        {!movie.poster_path && (
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #1c1f26 0%, #2d3139 100%)",
              color: "#58a6ff",
              fontSize: "3rem",
            }}
          >
            🎬
          </div>
        )}
        <div
          className="position-absolute top-0 end-0 p-3"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontSize: "40px",
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "40px",
              height: "40px",
            }}
          >
            <span style={{ position: "absolute" }}>⭐</span>
            <span
              style={{
                position: "absolute",
                fontSize: "14px",
                fontWeight: "bold",
                color: "#0d1117",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                lineHeight: "1",
              }}
            >
              {Math.min(10, Math.round(movie.vote_average) || 0)}
            </span>
          </div>
        </div>
        <div
          className="position-absolute bottom-0 start-0 end-0"
          style={{
            background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
            padding: "20px 12px 12px 12px",
          }}
        >
          <h6 className="text-white fw-bold mb-0" style={{ fontSize: "1rem" }}>
            {movie.title}
          </h6>
        </div>
      </div>
      <div className="card-body p-3 d-flex flex-column" style={{ flex: 1 }}>
        <div className="d-flex justify-content-between align-items-center mb-2">
          <div className="d-flex flex-wrap gap-1">
            {movie.genres &&
              Array.isArray(movie.genres) &&
              movie.genres.slice(0, 2).map((genre, idx) => (
                <span
                  key={idx}
                  className="badge"
                  style={{ fontSize: "0.75rem" }}
                >
                  {genre}
                </span>
              ))}

            {!movie.in_theaters && movie.isUserAdded && (
              <span
                style={{
                  backgroundColor: "#6c757d",
                  color: "white",
                  fontWeight: "600",
                  fontSize: "0.75rem",
                  padding: "0.2rem 0.5rem",
                  borderRadius: "12px",
                  display: "inline-flex",
                  alignItems: "center",
                }}
              >
                Your Movie
              </span>
            )}
          </div>

          {movie.in_theaters && (
            <span
              style={{
                backgroundColor: "#28a745",
                color: "white",
                fontWeight: "600",
                fontSize: "0.75rem",
                padding: "0.1rem 0.4rem",
                borderRadius: "5px",
                whiteSpace: "nowrap",
              }}
            >
              In Theaters
            </span>
          )}
        </div>

        <p
          className="card-text text-muted-custom line-clamp-2 flex-grow-1 mb-3"
          style={{ fontSize: "0.8rem", lineHeight: "1.4" }}
        >
          {movie.overview || "No description available"}
        </p>
        <div className="d-flex align-items-center justify-content-between mb-3">
          <small className="text-muted-custom" style={{ fontSize: "0.75rem" }}>
            ({Math.min(10, Math.max(0, movie.vote_average)) || 0}/10)
          </small>
          <StarRating
            rating={
              Math.round(Math.min(10, Math.max(0, movie.vote_average)) / 2) || 0
            }
            readOnly={true}
          />
        </div>
        {movie.isUserAdded && (
          <div className="d-flex gap-2">
            <button
              onClick={() => onEdit(movie)}
              className="btn btn-sm btn-outline-primary flex-grow-1"
              style={{ fontSize: "0.8rem", fontWeight: 600, padding: "0.4rem" }}
            >
              ✏️ Edit
            </button>
            <button
              onClick={() => onDelete(movie.id)}
              className="btn btn-sm btn-outline-danger"
              style={{ fontSize: "0.8rem", padding: "0.4rem 0.6rem" }}
            >
              🗑️
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieCard;

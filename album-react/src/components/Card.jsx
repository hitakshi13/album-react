function Card() {
  return (
    <div className="col">
      <div className="card dark-card shadow-sm border-0">
        <svg
          className="card-img-top"
          width="100%"
          height="225"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="100%" height="100%" fill="#343a40" />
          <text x="50%" y="50%" fill="#dee2e6" dy=".3em" textAnchor="middle">
            Thumbnail
          </text>
        </svg>

        <div className="card-body">
          <p className="card-text">
            This is a wider card with supporting text below as a natural lead-in.
          </p>
          <div className="d-flex justify-content-between align-items-center">
            <div className="btn-group">
              <button className="btn btn-sm btn-outline-light">View</button>
              <button className="btn btn-sm btn-outline-light">Edit</button>
            </div>
            <small className="text-muted-dark">9 mins</small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;

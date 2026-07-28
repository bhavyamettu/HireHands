import "./WorkerList.css";

function WorkerList() {

  const workers = [
    {
      id: 1,
      name: "Ravi Kumar",
      profession: "Electrician",
      city: "Vijayawada",
      rating: "⭐ 4.8"
    },
    {
      id: 2,
      name: "Suresh",
      profession: "Plumber",
      city: "Guntur",
      rating: "⭐ 4.7"
    },
    {
      id: 3,
      name: "Mahesh",
      profession: "Painter",
      city: "Hyderabad",
      rating: "⭐ 4.9"
    },
    {
      id: 4,
      name: "Ramesh",
      profession: "Carpenter",
      city: "Visakhapatnam",
      rating: "⭐ 4.6"
    }
  ];

  return (
    <section className="worker-list">

      <h2>Find Workers</h2>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search by profession..."
        />

        <input
          type="text"
          placeholder="Enter city..."
        />
      </div>

      <div className="workers">

        {workers.map((worker) => (
          <div className="worker-card" key={worker.id}>

            <div className="worker-image">👷</div>

            <h3>{worker.name}</h3>

            <p>{worker.profession}</p>

            <p>{worker.city}</p>

            <p>{worker.rating}</p>

            <button>View Profile</button>

          </div>
        ))}

      </div>

    </section>
  );
}

export default WorkerList;
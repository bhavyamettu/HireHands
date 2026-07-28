import "./CustomerDashboard.css";

function CustomerDashboard() {

  const bookings = [
    {
      id: 1,
      worker: "Ravi Kumar",
      profession: "Electrician",
      date: "30 July 2026",
      status: "Pending"
    },
    {
      id: 2,
      worker: "Suresh",
      profession: "Plumber",
      date: "2 August 2026",
      status: "Accepted"
    },
    {
      id: 3,
      worker: "Mahesh",
      profession: "Painter",
      date: "5 August 2026",
      status: "Completed"
    }
  ];

  return (
    <section className="dashboard">

      <h1>Customer Dashboard</h1>

      <p className="welcome">
        Welcome, Meghana 👋
      </p>

      <div className="booking-list">

        {bookings.map((booking) => (

          <div className="booking-card" key={booking.id}>

            <h3>{booking.worker}</h3>

            <p>{booking.profession}</p>

            <p><strong>Date:</strong> {booking.date}</p>

            <p>
              <strong>Status:</strong> {booking.status}
            </p>

            <button>View Details</button>

          </div>

        ))}

      </div>

    </section>
  );
}

export default CustomerDashboard;
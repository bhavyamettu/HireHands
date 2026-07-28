import "./WorkerProfile.css";

function WorkerProfile() {
  return (
    <section className="profile">

      <div className="profile-card">

        <div className="profile-image">
          👷
        </div>

        <h2>Ravi Kumar</h2>

        <h4>Electrician</h4>

        <p>⭐ 4.8</p>

        <p>📍 Vijayawada</p>

        <p><strong>Experience:</strong> 5 Years</p>

        <h3>Skills</h3>

        <ul>
          <li>Wiring</li>
          <li>Fan Installation</li>
          <li>Switch Repair</li>
          <li>Home Electrical Maintenance</li>
        </ul>

        <div className="buttons">

          <button className="contact-btn">
            Contact
          </button>

          <button className="book-btn">
            Book Now
          </button>

        </div>

      </div>

    </section>
  );
}

export default WorkerProfile;
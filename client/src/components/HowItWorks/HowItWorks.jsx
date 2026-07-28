import "./HowItWorks.css";

function HowItWorks() {
  return (
    <section className="how-it-works">

      <h2>How HireHands Works</h2>

      <div className="steps">

        <div className="step">
          <h1>🔍</h1>
          <h3>Search Workers</h3>
          <p>Find nearby skilled workers easily.</p>
        </div>

        <div className="step">
          <h1>📅</h1>
          <h3>Book Service</h3>
          <p>Select your preferred date and time.</p>
        </div>

        <div className="step">
          <h1>⭐</h1>
          <h3>Get Work Done</h3>
          <p>The worker visits and completes the job.</p>
        </div>

      </div>

    </section>
  );
}

export default HowItWorks;
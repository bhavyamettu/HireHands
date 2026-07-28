import "./Categories.css";

function Categories() {
  return (
    <section className="categories">
      <h2>Choose a Service</h2>

      <div className="category-container">
        <div className="card">
          <h3>⚡ Electrician</h3>
        </div>

        <div className="card">
          <h3>🚰 Plumber</h3>
        </div>

        <div className="card">
          <h3>🎨 Painter</h3>
        </div>

        <div className="card">
          <h3>🔨 Carpenter</h3>
        </div>
      </div>
    </section>
  );
}

export default Categories;
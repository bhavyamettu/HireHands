import "./RegisterForm.css";

function RegisterForm() {
  return (
    <section className="register">

      <h2>Create Account</h2>

      <form>

        <label>Full Name</label>
        <input
          type="text"
          placeholder="Enter your full name"
        />

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
        />

        <label>Phone Number</label>
        <input
          type="tel"
          placeholder="Enter your phone number"
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Create a password"
        />

        <button>Create Account</button>

      </form>

    </section>
  );
}

export default RegisterForm;
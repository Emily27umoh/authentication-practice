import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
function Register() {
   const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      console.log("Passwords do not match");
      return;
    }

    console.log("Register:", name, email, phone, password);
    localStorage.setItem("token", "fake-token-123")
    navigate("/dashboard");
  };

  return (
    <div>
        <section className="register">
            <div className="wrapper">
                <h2 className="Register-text">Register</h2>
                <form onSubmit={handleSubmit}>
                    <input type="text" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
                    <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <input type="number" placeholder="Phone number" value={phone} onChange={(e) => setPhone(e.target.value)} />
                    <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}/>
                    <input type="password" placeholder="Confirm password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}/>
                    <button className="btn-register" type="submit">Register</button>
                </form>
                <p> Already have an account? <Link to="/login">Login</Link> </p>
            </div>
        </section>
    </div>
  );
}

export default Register;
import { useState } from "react";
import {Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate  = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login attempt:", email, password);
    navigate("/dashboard");
  };
  

  return (
    <div>
      <section className="login">
            <div className="wrapper">
                <h2 className="text-login">Login</h2>
                <form onSubmit={handleSubmit}>
                    <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}/>
                    <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}/>
                    <p className="p-login"> Don't have an account? <Link to="/register">Register</Link> </p>
                    <button className="btn-login" type="submit">Login</button>
                </form>
                
            </div>
      </section>
    </div>
  );
}

export default Login;
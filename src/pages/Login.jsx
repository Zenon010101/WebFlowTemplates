import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import "../styles/global.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");  
    return(
        <main className="login">
            <section className="login-section">
                <h1>Login</h1>
                <form className="login-form">
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button type="submit">Login</button>
                </form>
            </section>
        </main>
    );
}

export default Login;
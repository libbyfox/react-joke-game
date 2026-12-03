import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleRegister = () => {
        localStorage.setItem("username", username);
        localStorage.setItem("password", password);

        alert("Registration successful!");

        navigate("/login");
    };

    return (
        <div>
            <h1>Register</h1>
            <p>Create your account to play the Joke Game.</p>

            <div>
                <label>Username:</label>
                <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
            </div>

            <div>
                <label>Password:</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button onClick={handleRegister}>Register</button>
            </div>
        </div>
    );
}

export default Register;
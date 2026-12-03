import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const handleLogin = () => {
    const savedUsername = localStorage.getItem("username");
    const savedPassword = localStorage.getItem("password");

    if (username === savedUsername && password === savedPassword) {
        navigate("/game");
    } else {
        alert("Incorrect username or password!");
    }
};
    return (
        <div>
            <h1>Login</h1>
            <p>Log in to play the Joke Game.</p>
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
    <button onClick={handleLogin}>Login</button>
</div>
        </div>
    );
}

export default Login;
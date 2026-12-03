import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import JokeGame from "./components/JokeGame.jsx";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/register" />} />
                <Route path="/register" element={<div>Registration page coming soon</div>} />
                <Route path="/login" element={<div>Login page coming soon</div>} />
                <Route path="/game" element={<JokeGame />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
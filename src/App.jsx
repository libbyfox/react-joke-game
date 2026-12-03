import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import JokeGame from "./components/JokeGame.jsx";
import Register from "./pages/Register.jsx";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/register" />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<div>Login page coming soon</div>} />
                <Route path="/game" element={<JokeGame />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
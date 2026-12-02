import { useState, useEffect } from "react";

function JokeGame() {
    const [joke, setJoke] = useState({});

    const fetchJoke = async () => {
    const response = await fetch("https://v2.jokeapi.dev/joke/Any?safe-mode");        const data = await response.json();
        setJoke(data);
    };

    useEffect(() => {
        console.log("useEffect is running");
        fetchJoke();
    }, []);

    return (
        <div>
            <h1>Joke Game</h1>
            <p>Setup: {joke.setup}</p>
            <p>Punchline: {joke.delivery}</p>
            <button onClick={fetchJoke}>
            Generate Another Joke
            </button>       
             </div>
    );
}

export default JokeGame;
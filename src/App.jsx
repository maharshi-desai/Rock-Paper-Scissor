import { useState } from 'react'
import "./style.css"

function App() {

  const [userScore, setUserScore] = useState(0);
  const [compScore, setCompScore] = useState(0);
  const [userMove, setUserMove] = useState("");
  const [compMove, setCompMove] = useState("");
  const [rounds, setRounds] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [resultText, setResultText] = useState("");
  const [history, setHistory] = useState([]);


  const getComputerMove = () => {
    let randomNo = Math.random();

    if (randomNo < 0.34) return "🪨";
    else if (randomNo < 0.67) return "📜";
    else return "✂️";
  };


  const handleClick = (move) => {

    let _userMove = move;
    let _computerMove = getComputerMove();
    let result = "";

    const resultMap = {
    draw: "It's a Draw 🤝",
    user: "You Won 🎉",
    computer: "Computer Won 💻"
    };

    if (_userMove === _computerMove) {
      result = "draw";
    } else if (
      (_userMove === "🪨" && _computerMove === "✂️") ||
      (_userMove === "📜" && _computerMove === "🪨") ||
      (_userMove === "✂️" && _computerMove === "📜")
    ) {
      result = "user";
    } else {
      result = "computer";
    }

    setHistory([
    ...history,
    `Round ${history.length + 1}: ${_userMove} vs ${_computerMove} → ${resultMap[result]}`
    ]);

    setResultText(resultMap[result]);

    setUserMove(_userMove);
    setCompMove(_computerMove);

    if (result === "user") {
      setUserScore(prev => prev + 1);

      setStreak(prev => {
      const newStreak = prev + 1;
      setBestStreak(prevBest => Math.max(prevBest, newStreak));
      return newStreak;
      });
    } else if (result === "computer") {
      setCompScore(prev => prev + 1);
      setStreak(0)
    }

    setRounds(rounds+1)
    };


    const handleReset = () => {
      setUserScore(0);
      setCompScore(0);
      setUserMove("");
      setCompMove("");
      setRounds(0);
      setStreak(0);
      setResultText("");
      setHistory([]);
    }

  return (
    <div id='outermost'>

      <h1 className="title">🎮 Rock Paper Scissors</h1>
      <h2 className="score-title">Computer : User</h2>

        <div>
          <h3>Computer Move: {compMove}</h3>
          <h3>Your Move: {userMove}</h3>
        </div>

      <h2>{compScore} : {userScore}</h2>

      <h2 style={{ color: resultText.includes("Won 🎉") ? "green" : 
          resultText.includes("Computer") ? "red" : "gray"}}>
          {resultText}
      </h2>

      <h2>Total Rounds: {rounds}</h2>

      <h3>🔥 Streak: {streak}</h3>  
      <h3>🏆 Best Streak: {bestStreak}</h3>

      <button onClick={ () => handleClick("🪨")}>🪨</button>
      <button onClick={ () => handleClick("📜")}>📜</button>
      <button onClick={ () => handleClick("✂️")}>✂️</button>

      <br/> <br/>

      <button onClick={handleReset}>
        {rounds === 0 ? "Start Game" : "Reset Game 🔄"}
      </button>

      {history.length > 0 && (
        <div>
        <h3>📜 History</h3>
        {history.map((item, index) => (
        <p key={index}>{item}</p>
        ))}
        </div> 
      )}

    </div>
  )
}


export default App

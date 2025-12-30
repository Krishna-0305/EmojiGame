import './index.css'

const WinOrLoseCard = props => {
  const {isLose, score, onPlayAgain} = props
  const result = isLose ? 'You Lose' : 'You Won'
  const resultText = isLose ? 'Score' : 'Best Score'
  const winorLoseImg = isLose
    ? 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
  return (
    <div className="win-or-lose-container">
      <div className="result-container">
        <h1>{result}</h1>
        <p>{resultText}</p>
        <p className="result">{score}/12</p>
        <button onClick={onPlayAgain} className="play-again-btn" type="button">
          Play Again
        </button>
      </div>
      <img src={winorLoseImg} alt="win or lose" />
    </div>
  )
}

export default WinOrLoseCard

import './index.css'

const NavBar = props => {
  const {score, topScore, showResults} = props

  return (
    <div className="navbar-container">
      <div className="emoji-logo">
        <img
          src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
          alt="emoji logo"
        />
        <h1>Emoji Game</h1>
      </div>
      <div className="scores">
        {showResults ? null : (
          <>
            <p>Score: {score}</p>
            <p>Top Score: {topScore}</p>
          </>
        )}
      </div>
    </div>
  )
}

export default NavBar

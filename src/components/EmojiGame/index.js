import {Component} from 'react'
import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'
import './index.css'

class EmojiGame extends Component {
  state = {
    clickedEmojis: [],
    score: 0,
    topScore: 0,
    isLose: false,
  }

  shuffledEmojisList = () => {
    const {emojisList} = this.props
    return emojisList.sort(() => Math.random() - 0.5)
  }

  onEmoji = id => {
    this.setState(prev => {
      if (prev.clickedEmojis.includes(id)) {
        return {isLose: true}
      }
      return {
        clickedEmojis: [...prev.clickedEmojis, id],
        score: prev.score + 1,
        topScore:
          prev.score + 1 <= prev.topScore ? prev.topScore : prev.topScore + 1,
      }
    })
  }

  onPlayAgain = () => {
    this.setState(prev => ({
      isLose: false,
      score: 0,
      topScore: prev.topScore,
      clickedEmojis: [],
    }))
  }

  render() {
    const {score, topScore, isLose, clickedEmojis} = this.state
    const shuffledEmojisList = this.shuffledEmojisList()
    const showResults = isLose || clickedEmojis.length === 12
    return (
      <div className="app-container">
        <NavBar showResults={showResults} score={score} topScore={topScore} />
        <div className="emojis-container">
          {showResults ? (
            <WinOrLoseCard
              onPlayAgain={this.onPlayAgain}
              isLose={isLose}
              score={score}
            />
          ) : (
            <ul>
              {shuffledEmojisList.map(eachEmoji => (
                <EmojiCard
                  onEmoji={this.onEmoji}
                  key={eachEmoji.id}
                  {...eachEmoji}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }
}

export default EmojiGame

import './index.css'

const EmojiCard = props => {
  const {emojiUrl, emojiName, id, onEmoji} = props
  const onClickEmoji = () => {
    onEmoji(id)
  }

  return (
    <li>
      <button onClick={onClickEmoji} type="button">
        <img src={emojiUrl} alt={emojiName} />
      </button>
    </li>
  )
}

export default EmojiCard

import React from 'react'
import { EMOJI_MAP, LABEL_MAP } from '../../constants/gameConstants'
import './ChoiceButton.css'

const ChoiceButton = React.memo(({ choice, onClick, disabled }) => {
  return (
    <button
      className={`choice-button ${choice} ${disabled ? 'disabled' : ''}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={`Choose ${LABEL_MAP[choice]}`}
    >
      <span className="choice-emoji">{EMOJI_MAP[choice]}</span>
      <span className="choice-label">{LABEL_MAP[choice]}</span>
    </button>
  )
})

ChoiceButton.displayName = 'ChoiceButton'

export default ChoiceButton


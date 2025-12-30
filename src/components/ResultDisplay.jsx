import React from 'react'
import { EMOJI_MAP, RESULT_MESSAGES, RESULT_COLORS } from '../../constants/gameConstants'
import './ResultDisplay.css'

const ResultDisplay = React.memo(({ playerChoice, compChoice, result, onPlayAgain }) => {
  return (
    <div className="result-display" role="region" aria-live="polite">
      <div className="choices-comparison">
        <div className="choice-display">
          <div className="choice-emoji-large" aria-hidden="true">{EMOJI_MAP[playerChoice]}</div>
          <div className="choice-name">You</div>
        </div>
        <div className="vs" aria-label="versus">VS</div>
        <div className="choice-display">
          <div className="choice-emoji-large" aria-hidden="true">{EMOJI_MAP[compChoice]}</div>
          <div className="choice-name">Computer</div>
        </div>
      </div>
      
      <div 
        className="result-message"
        style={{ color: RESULT_COLORS[result] }}
        role="status"
      >
        {RESULT_MESSAGES[result]}
      </div>
      
      <button className="play-again-button" onClick={onPlayAgain}>
        Play Again
      </button>
    </div>
  )
})

ResultDisplay.displayName = 'ResultDisplay'

export default ResultDisplay


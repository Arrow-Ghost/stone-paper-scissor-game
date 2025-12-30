import React from 'react'
import './ScoreCounter.css'

const ScoreCounter = React.memo(({ playerScore, compScore, onReset }) => {
  return (
    <div className="score-counter">
      <div className="score-display" role="status" aria-label={`Score: You ${playerScore}, Computer ${compScore}`}>
        <div className="score-item">
          <div className="score-label">You</div>
          <div className="score-value player-score" aria-label={`Your score: ${playerScore}`}>{playerScore}</div>
        </div>
        <div className="score-separator" aria-hidden="true">-</div>
        <div className="score-item">
          <div className="score-label">Computer</div>
          <div className="score-value computer-score" aria-label={`Computer score: ${compScore}`}>{compScore}</div>
        </div>
      </div>
      <button className="reset-button" onClick={onReset} aria-label="Reset scores">
        Reset Scores
      </button>
    </div>
  )
})

ScoreCounter.displayName = 'ScoreCounter'

export default ScoreCounter


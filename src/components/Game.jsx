import React, { useState, useCallback, useMemo } from 'react'
import ScoreCounter from './ScoreCounter'
import ChoiceButton from './ChoiceButton'
import ResultDisplay from './ResultDisplay'
import { CHOICES } from '../../constants/gameConstants'
import { getResult, getRandomChoice } from '../utils/gameLogic'
import './Game.css'

function Game() {
  const [playerScore, setPlayerScore] = useState(0)
  const [compScore, setCompScore] = useState(0)
  const [playerChoice, setPlayerChoice] = useState(null)
  const [compChoice, setCompChoice] = useState(null)
  const [result, setResult] = useState(null)
  const [showResult, setShowResult] = useState(false)

  const handleChoice = useCallback((choice) => {
    const computerChoice = getRandomChoice()
    const gameResult = getResult(choice, computerChoice)
    
    // Batch state updates for better performance
    setPlayerChoice(choice)
    setCompChoice(computerChoice)
    setResult(gameResult)
    setShowResult(true)
    
    // Update scores based on result
    if (gameResult === 'win') {
      setPlayerScore(prev => prev + 1)
    } else if (gameResult === 'lose') {
      setCompScore(prev => prev + 1)
    }
  }, [])

  const resetGame = useCallback(() => {
    setPlayerChoice(null)
    setCompChoice(null)
    setResult(null)
    setShowResult(false)
  }, [])

  const resetScores = useCallback(() => {
    setPlayerScore(0)
    setCompScore(0)
    resetGame()
  }, [resetGame])

  // Memoize choice buttons to prevent unnecessary re-renders
  const choiceButtons = useMemo(() => 
    CHOICES.map(choice => (
      <ChoiceButton
        key={choice}
        choice={choice}
        onClick={() => handleChoice(choice)}
        disabled={showResult}
      />
    )), [handleChoice, showResult]
  )

  return (
    <div className="game-container">
      <ScoreCounter 
        playerScore={playerScore} 
        compScore={compScore} 
        onReset={resetScores}
      />
      
      <div className="choices-section">
        <h2 className="section-title">Choose your weapon:</h2>
        <div className="choices-buttons">
          {choiceButtons}
        </div>
      </div>

      {showResult && (
        <ResultDisplay
          playerChoice={playerChoice}
          compChoice={compChoice}
          result={result}
          onPlayAgain={resetGame}
        />
      )}
    </div>
  )
}

export default Game


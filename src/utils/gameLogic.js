import { CHOICES } from '../../constants/gameConstants'

export const getResult = (playerChoice, compChoice) => {
  if (playerChoice === compChoice) {
    return 'draw'
  }
  
  const winConditions = {
    rock: 'scissors',
    paper: 'rock',
    scissors: 'paper'
  }
  
  return winConditions[playerChoice] === compChoice ? 'win' : 'lose'
}

export const getRandomChoice = () => {
  return CHOICES[Math.floor(Math.random() * CHOICES.length)]
}


import React from 'react';
import { useEffect } from 'react';
import Card from './components/Card';
import GameHeader from './components/GameHeader';
const App = () => {
  const cardValues = [
    '🍇',
    '🍈',
    '🍉',
    '🍊',
    '🍋',
    '🍋‍🟩',
    '🍌',
    '🍍',
    '🍇',
    '🍈',
    '🍉',
    '🍊',
    '🍋',
    '🍋‍🟩',
    '🍌',
    '🍍',
  ];
  const [cards, setCards] = React.useState([]);
  const [flippedCards, setFlippedCards] = React.useState([]);
  const [matchedCards, setMatchedCards] = React.useState([]);
  const [moves, setMoves] = React.useState(0);
  const [score, setScore] = React.useState(0);

  const initializeGame = () => {
    // Shuffle the cards

    const finalCards = cardValues.map((value, index) => {
      return {
        id: index,
        value,
        isFlipped: false,
        isMatched: false,
      };
    });

    setCards(finalCards);
  };
  const handleCardClick = (card) => {
    //? Logic to handle card click

    if (card.isFlipped || card.isMatched) {
      // Card already flipped or matched, do nothing
      return;
    }

    // Don't allow more than 2 flipped cards at a time
    if (flippedCards.length >= 2) {
      return;
    }

    const newCards = cards.map((c) => {
      if (c.id === card.id) {
        return { ...c, isFlipped: true };
      } else {
        return c;
      }
    });
    setCards(newCards);
    const newFlippedCards = [...flippedCards, card.id];
    setFlippedCards(newFlippedCards);

    // Check for match when we have 2 flipped cards
    if (newFlippedCards.length === 2) {
      const firstCard = newCards[newFlippedCards[0]];
      const secondCard = newCards[newFlippedCards[1]];

      // Increment moves each time we compare 2 cards
      setMoves(moves + 1);

      if (firstCard.value === secondCard.value) {
        // Mark both cards as matched
        const updatedCards = newCards.map((c) => {
          if (c.id === newFlippedCards[0] || c.id === newFlippedCards[1]) {
            return { ...c, isMatched: true };
          } else {
            return c;
          }
        });
        setCards(updatedCards);
        const newMatched = [
          ...matchedCards,
          newFlippedCards[0],
          newFlippedCards[1],
        ];
        setMatchedCards(newMatched);
        setFlippedCards([]);
        // Increment score when cards match
        setScore(score + 1);
      } else {
        // Flip both cards back after a short delay
        setTimeout(() => {
          const resetCards = newCards.map((c) => {
            if (c.id === newFlippedCards[0] || c.id === newFlippedCards[1]) {
              return { ...c, isFlipped: false };
            } else {
              return c;
            }
          });
          setCards(resetCards);
          setFlippedCards([]);
        }, 1000);
      }
    }
  };
  useEffect(() => {
    initializeGame();
  }, []);
  return (
    <div className="app">
      <GameHeader score={score} moves={moves} />

      <div className="cards-grid">
        {cards.map((card, index) => {
          return <Card key={card.id} card={card} onClick={handleCardClick} />;
        })}
      </div>
    </div>
  );
};

export default App;

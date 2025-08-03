
// pages/index.tsx
import { useState, useEffect } from 'react';
import Head from 'next/head';

const emojiSet = ['🍎', '🚀', '🐶', '🎲', '⚽', '🎵'];

const shuffleCards = () => {
  const doubled = [...emojiSet, ...emojiSet];
  return doubled
    .map((emoji, index) => ({ id: index, emoji, matched: false }))
    .sort(() => Math.random() - 0.5);
};

export default function Home() {
  const [cards, setCards] = useState([]);
  const [firstChoice, setFirstChoice] = useState(null);
  const [secondChoice, setSecondChoice] = useState(null);
  const [disabled, setDisabled] = useState(false);

  useEffect(() => {
    setCards(shuffleCards());
  }, []);

  useEffect(() => {
    if (firstChoice && secondChoice) {
      setDisabled(true);
      if (firstChoice.emoji === secondChoice.emoji) {
        setCards(prev =>
          prev.map(card =>
            card.emoji === firstChoice.emoji ? { ...card, matched: true } : card
          )
        );
        resetTurn();
      } else {
        setTimeout(() => resetTurn(), 1000);
      }
    }
  }, [firstChoice, secondChoice]);

  const handleChoice = (card) => {
    if (!disabled) {
      firstChoice ? setSecondChoice(card) : setFirstChoice(card);
    }
  };

  const resetTurn = () => {
    setFirstChoice(null);
    setSecondChoice(null);
    setDisabled(false);
  };

  return (
    <>
      <Head>
        <title>Emoji Memory Game</title>
      </Head>
      <main className="min-h-screen bg-yellow-50 flex flex-col items-center p-4">
        <h1 className="text-3xl font-bold my-4">Emoji Memory Game</h1>
        <div className="grid grid-cols-4 gap-4">
          {cards.map(card => (
            <div
              key={card.id}
              className="w-20 h-20 text-3xl flex items-center justify-center bg-white border rounded shadow cursor-pointer"
              onClick={() => handleChoice(card)}
            >
              {card === firstChoice || card === secondChoice || card.matched ? card.emoji : '❓'}
            </div>
          ))}
        </div>
        <button
          onClick={() => setCards(shuffleCards())}
          className="mt-6 px-4 py-2 bg-green-500 text-white rounded"
        >
          Restart
        </button>
      </main>
    </>
  );
}

import React, { useState } from 'react';
import './App.css';

const initialCards = [
  { id: 1, question: "What is the capital of France?", answer: "Paris" },
  { id: 2, question: "What is 2 + 2?", answer: "4" },
  { id: 3, question: "What is the largest planet in our solar system?", answer: "Jupiter" },
  { id: 4, question: "Who wrote Romeo and Juliet?", answer: "William Shakespeare" },
  { id: 5, question: "What is the chemical symbol for water?", answer: "H2O" },
];

function App() {
  const [cards, setCards] = useState(initialCards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [newQuestion, setNewQuestion] = useState('');
  const [newAnswer, setNewAnswer] = useState('');

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % cards.length);
    setShowAnswer(false);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
    setShowAnswer(false);
  };

  const handleDelete = () => {
    const updated = cards.filter((_, i) => i !== currentIndex);
    setCards(updated);
    setCurrentIndex(0);
    setShowAnswer(false);
  };

  const handleAdd = () => {
    if (newQuestion && newAnswer) {
      setCards([...cards, { id: Date.now(), question: newQuestion, answer: newAnswer }]);
      setNewQuestion('');
      setNewAnswer('');
      setIsAdding(false);
    }
  };

  const handleEdit = () => {
    const updated = cards.map((card, i) =>
      i === currentIndex ? { ...card, question: newQuestion, answer: newAnswer } : card
    );
    setCards(updated);
    setIsEditing(false);
    setShowAnswer(false);
  };

  const startEdit = () => {
    setNewQuestion(cards[currentIndex].question);
    setNewAnswer(cards[currentIndex].answer);
    setIsEditing(true);
  };

  if (cards.length === 0) return (
    <div className="App">
      <div className="container">
        <h1>📚 Flashcard Quiz</h1>
        <p style={{color:'white', fontSize:'1.2rem'}}>No cards! Add some below.</p>
        <button className="btn add-btn" onClick={() => setIsAdding(true)}>+ Add Card</button>
        {isAdding && (
          <div className="form-box">
            <input placeholder="Question" value={newQuestion} onChange={e => setNewQuestion(e.target.value)} />
            <input placeholder="Answer" value={newAnswer} onChange={e => setNewAnswer(e.target.value)} />
            <button className="btn" onClick={handleAdd}>Save</button>
            <button className="btn cancel-btn" onClick={() => setIsAdding(false)}>Cancel</button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="App">
      <div className="container">
        <h1>📚 Flashcard Quiz</h1>
        <p className="counter">Card {currentIndex + 1} of {cards.length}</p>

        {isEditing ? (
          <div className="form-box">
            <input placeholder="Question" value={newQuestion} onChange={e => setNewQuestion(e.target.value)} />
            <input placeholder="Answer" value={newAnswer} onChange={e => setNewAnswer(e.target.value)} />
            <button className="btn" onClick={handleEdit}>Save</button>
            <button className="btn cancel-btn" onClick={() => setIsEditing(false)}>Cancel</button>
          </div>
        ) : (
          <div className="card">
            <p className="question">{cards[currentIndex].question}</p>
            {showAnswer && <p className="answer">{cards[currentIndex].answer}</p>}
            <button className="btn show-btn" onClick={() => setShowAnswer(!showAnswer)}>
              {showAnswer ? 'Hide Answer' : 'Show Answer'}
            </button>
          </div>
        )}

        <div className="nav-buttons">
          <button className="btn" onClick={handlePrev}>◀ Previous</button>
          <button className="btn" onClick={handleNext}>Next ▶</button>
        </div>

        <div className="action-buttons">
          <button className="btn add-btn" onClick={() => setIsAdding(!isAdding)}>+ Add</button>
          <button className="btn edit-btn" onClick={startEdit}>✏️ Edit</button>
          <button className="btn delete-btn" onClick={handleDelete}>🗑️ Delete</button>
        </div>

        {isAdding && (
          <div className="form-box">
            <input placeholder="Question" value={newQuestion} onChange={e => setNewQuestion(e.target.value)} />
            <input placeholder="Answer" value={newAnswer} onChange={e => setNewAnswer(e.target.value)} />
            <button className="btn" onClick={handleAdd}>Save</button>
            <button className="btn cancel-btn" onClick={() => setIsAdding(false)}>Cancel</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
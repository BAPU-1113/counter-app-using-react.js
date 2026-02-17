import React, { useState, useEffect } from 'react';
import './App.css';

function CounterApp() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([]);
  const [isPositive, setIsPositive] = useState(true);
  const [lastAction, setLastAction] = useState('Start');

  // Update the color theme based on count value
  useEffect(() => {
    setIsPositive(count >= 0);
    
    // Keep history limited to last 10 actions
    if (history.length > 10) {
      setHistory(history.slice(history.length - 10));
    }
  }, [count, history]);

  const increment = () => {
    const newCount = count + 1;
    setCount(newCount);
    setHistory([...history, { action: 'Increment', from: count, to: newCount }]);
    setLastAction('Incremented');
  };

  const decrement = () => {
    const newCount = count - 1;
    setCount(newCount);
    setHistory([...history, { action: 'Decrement', from: count, to: newCount }]);
    setLastAction('Decremented');
  };

  const reset = () => {
    if (count !== 0) {
      setHistory([...history, { action: 'Reset', from: count, to: 0 }]);
      setLastAction('Reset');
    }
    setCount(0);
  };

  const addFive = () => {
    const newCount = count + 5;
    setCount(newCount);
    setHistory([...history, { action: 'Add 5', from: count, to: newCount }]);
    setLastAction('Added 5');
  };

  const subtractFive = () => {
    const newCount = count - 5;
    setCount(newCount);
    setHistory([...history, { action: 'Subtract 5', from: count, to: newCount }]);
    setLastAction('Subtracted 5');
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <div className={`app-container ${isPositive ? 'positive-theme' : 'negative-theme'}`}>
      <div className="counter-container">
        <header>
          <h1>React Counter App</h1>
          <p className="subtitle">A simple counter with history tracking</p>
        </header>

        <div className="counter-display">
          <div className={`count-value ${!isPositive ? 'negative' : ''}`}>
            {count}
          </div>
          <div className="count-status">
            {count === 0 
              ? 'Count is zero' 
              : count > 0 
                ? `Count is positive (+${count})` 
                : `Count is negative (${count})`
            }
          </div>
          <div className="last-action">
            Last action: <span>{lastAction}</span>
          </div>
        </div>

        <div className="controls">
          <div className="main-controls">
            <button 
              className="control-btn decrement-btn" 
              onClick={decrement}
              aria-label="Decrease count by 1"
            >
              <span className="btn-icon">−</span> Decrement
            </button>
            
            <button 
              className="control-btn reset-btn" 
              onClick={reset}
              aria-label="Reset count to zero"
            >
              <span className="btn-icon">↺</span> Reset
            </button>
            
            <button 
              className="control-btn increment-btn" 
              onClick={increment}
              aria-label="Increase count by 1"
            >
              <span className="btn-icon">+</span> Increment
            </button>
          </div>
          
          <div className="secondary-controls">
            <button 
              className="control-btn subtract-five-btn" 
              onClick={subtractFive}
              aria-label="Subtract 5 from count"
            >
              <span className="btn-icon">−5</span> Subtract 5
            </button>
            
            <button 
              className="control-btn add-five-btn" 
              onClick={addFive}
              aria-label="Add 5 to count"
            >
              <span className="btn-icon">+5</span> Add 5
            </button>
          </div>
        </div>

        <div className="history-section">
          <div className="history-header">
            <h2>Action History</h2>
            {history.length > 0 && (
              <button 
                className="clear-history-btn" 
                onClick={clearHistory}
                aria-label="Clear history"
              >
                Clear History
              </button>
            )}
          </div>
          
          {history.length === 0 ? (
            <div className="empty-history">
              No actions yet. Start counting!
            </div>
          ) : (
            <div className="history-list">
              {[...history].reverse().map((entry, index) => (
                <div key={index} className="history-item">
                  <div className="history-action">{entry.action}</div>
                  <div className="history-change">
                    {entry.from} → {entry.to}
                    <span className="history-difference">
                      ({entry.to - entry.from > 0 ? '+' : ''}{entry.to - entry.from})
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          <div className="history-footer">
            Total actions: {history.length}
          </div>
        </div>

        <div className="app-info">
          <p>Click buttons to change the count. The theme changes when count is negative.</p>
          <p>Maximum of 10 actions are kept in history.</p>
        </div>
      </div>
    </div>
  );
}

export default CounterApp;
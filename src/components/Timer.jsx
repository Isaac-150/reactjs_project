import React, { useState, useEffect } from 'react';

const Timer = ({ initialTime, onTimeUp, onTimeTick }) => {
  const [timeLeft, setTimeLeft] = useState(initialTime);

  useEffect(() => {
    // Reset timer when initialTime prop changes (e.g. difficulty load or local storage resume)
    setTimeLeft(initialTime);
  }, [initialTime]);

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft((prev) => {
        const newTime = prev - 1;
        if (onTimeTick) onTimeTick(newTime);
        return newTime;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft, onTimeUp, onTimeTick]);

  const formatTime = (seconds) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  const isLowTime = timeLeft < 10;

  return (
    <div className={`timer-container ${isLowTime ? 'timer-low' : ''}`}>
      <span className="timer-icon">⏳</span>
      <span className="timer-text">{formatTime(timeLeft)}</span>
    </div>
  );
};

export default Timer;

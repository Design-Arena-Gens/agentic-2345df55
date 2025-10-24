'use client';

import { useState, useEffect, useRef } from 'react';

const motivationalQuotes = [
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    time: 0
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
    time: 30
  },
  {
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
    time: 60
  },
  {
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
    time: 90
  },
  {
    text: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius",
    time: 120
  },
  {
    text: "Everything you've ever wanted is on the other side of fear.",
    author: "George Addair",
    time: 150
  },
  {
    text: "Believe in yourself. You are braver than you think, more talented than you know, and capable of more than you imagine.",
    author: "Roy T. Bennett",
    time: 180
  },
  {
    text: "I learned that courage was not the absence of fear, but the triumph over it.",
    author: "Nelson Mandela",
    time: 210
  },
  {
    text: "The only impossible journey is the one you never begin.",
    author: "Tony Robbins",
    time: 240
  },
  {
    text: "Your limitation—it's only your imagination.",
    author: "Unknown",
    time: 270
  },
  {
    text: "Push yourself, because no one else is going to do it for you.",
    author: "Unknown",
    time: 300
  },
  {
    text: "Great things never come from comfort zones.",
    author: "Unknown",
    time: 330
  },
  {
    text: "Dream it. Wish it. Do it.",
    author: "Unknown",
    time: 360
  },
  {
    text: "Success doesn't just find you. You have to go out and get it.",
    author: "Unknown",
    time: 390
  },
  {
    text: "The harder you work for something, the greater you'll feel when you achieve it.",
    author: "Unknown",
    time: 420
  },
  {
    text: "Dream bigger. Do bigger.",
    author: "Unknown",
    time: 450
  },
  {
    text: "Don't stop when you're tired. Stop when you're done.",
    author: "Unknown",
    time: 480
  },
  {
    text: "Wake up with determination. Go to bed with satisfaction.",
    author: "Unknown",
    time: 510
  },
  {
    text: "Do something today that your future self will thank you for.",
    author: "Sean Patrick Flanery",
    time: 540
  },
  {
    text: "You are capable of amazing things.",
    author: "Unknown",
    time: 570
  }
];

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const totalDuration = 600; // 10 minutes in seconds

  useEffect(() => {
    if (isPlaying && currentTime < totalDuration) {
      timerRef.current = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= totalDuration) {
            setIsPlaying(false);
            return totalDuration;
          }
          return prev + 0.1;
        });
      }, 100);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isPlaying, currentTime]);

  useEffect(() => {
    const nextQuoteIndex = motivationalQuotes.findIndex(
      (quote, idx) =>
        idx > currentQuoteIndex && currentTime >= quote.time
    );
    if (nextQuoteIndex !== -1) {
      setCurrentQuoteIndex(nextQuoteIndex);
    }
  }, [currentTime, currentQuoteIndex]);

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const restart = () => {
    setCurrentTime(0);
    setCurrentQuoteIndex(0);
    setIsPlaying(true);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (currentTime / totalDuration) * 100;
  const currentQuote = motivationalQuotes[currentQuoteIndex];

  const backgroundColors = [
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  ];

  const currentBg = backgroundColors[Math.floor((currentTime / 120) % backgroundColors.length)];

  return (
    <div style={{
      minHeight: '100vh',
      background: currentBg,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      transition: 'background 2s ease',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated particles */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: 'none'
      }}>
        {[...Array(20)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute',
            width: '4px',
            height: '4px',
            background: 'rgba(255,255,255,0.5)',
            borderRadius: '50%',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `float ${5 + Math.random() * 10}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 5}s`
          }} />
        ))}
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-20px) translateX(20px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Quote Display */}
      <div style={{
        maxWidth: '800px',
        textAlign: 'center',
        marginBottom: '60px',
        animation: 'fadeIn 1s ease',
        zIndex: 1
      }}>
        <h1 style={{
          color: 'white',
          fontSize: '3rem',
          fontWeight: 'bold',
          marginBottom: '20px',
          textShadow: '2px 2px 20px rgba(0,0,0,0.3)',
          lineHeight: '1.4'
        }}>
          {currentQuote.text}
        </h1>
        <p style={{
          color: 'rgba(255,255,255,0.9)',
          fontSize: '1.5rem',
          fontStyle: 'italic',
          textShadow: '1px 1px 10px rgba(0,0,0,0.3)'
        }}>
          — {currentQuote.author}
        </p>
      </div>

      {/* Controls */}
      <div style={{
        background: 'rgba(255,255,255,0.2)',
        backdropFilter: 'blur(10px)',
        borderRadius: '20px',
        padding: '30px',
        minWidth: '400px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
        zIndex: 1
      }}>
        {/* Time Display */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          color: 'white',
          fontSize: '1.2rem',
          marginBottom: '15px',
          fontWeight: '600'
        }}>
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(totalDuration)}</span>
        </div>

        {/* Progress Bar */}
        <div style={{
          width: '100%',
          height: '8px',
          background: 'rgba(255,255,255,0.3)',
          borderRadius: '4px',
          marginBottom: '20px',
          overflow: 'hidden'
        }}>
          <div style={{
            width: `${progress}%`,
            height: '100%',
            background: 'white',
            transition: 'width 0.1s linear',
            borderRadius: '4px'
          }} />
        </div>

        {/* Buttons */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '15px'
        }}>
          <button
            onClick={togglePlayPause}
            style={{
              padding: '15px 40px',
              fontSize: '1.2rem',
              fontWeight: 'bold',
              background: 'white',
              color: '#667eea',
              border: 'none',
              borderRadius: '50px',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
              transition: 'transform 0.2s, box-shadow 0.2s'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.3)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
            }}
          >
            {isPlaying ? '⏸ Pause' : '▶ Play'}
          </button>
          <button
            onClick={restart}
            style={{
              padding: '15px 40px',
              fontSize: '1.2rem',
              fontWeight: 'bold',
              background: 'rgba(255,255,255,0.3)',
              color: 'white',
              border: '2px solid white',
              borderRadius: '50px',
              cursor: 'pointer',
              backdropFilter: 'blur(5px)',
              transition: 'transform 0.2s, background 0.2s'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.background = 'rgba(255,255,255,0.4)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.background = 'rgba(255,255,255,0.3)';
            }}
          >
            ↻ Restart
          </button>
        </div>
      </div>

      {/* Quote Counter */}
      <div style={{
        marginTop: '30px',
        color: 'white',
        fontSize: '1rem',
        textShadow: '1px 1px 5px rgba(0,0,0,0.3)',
        zIndex: 1
      }}>
        Quote {currentQuoteIndex + 1} of {motivationalQuotes.length}
      </div>
    </div>
  );
}

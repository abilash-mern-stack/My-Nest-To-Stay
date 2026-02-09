// IconBackground.jsx
import React from 'react';

// Icon Background Component
const IconBackgroundGrid = () => {
    const icons = ['🏠', '🏢', '🏬', '🏭', '🏛️', '🏗️', '🏘️', '🏚️', '🏪', '🏫', '🏨', '🏩', '🏦', '🏤'];
    const rows = 12;
    const cols = 18;
    const iconSpacingX = 100 / (cols - 1);
    const iconSpacingY = 100 / (rows - 1);
    const iconGrid = [];
    
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        iconGrid.push({
          icon: icons[(row * cols + col) % icons.length],
          top: `${row * iconSpacingY}%`,
          left: `${col * iconSpacingX}%`,
        });
      }
    }
  
    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'hidden',
        zIndex: 0,
        pointerEvents: 'none',
      }}>
        {iconGrid.map((item, index) => (
          <div
            key={index}
            style={{
              position: 'absolute',
              fontSize: '28px',
              opacity: 0.08,
              color: '#667eea',
              transform: 'translate(-50%, -50%)',
              filter: 'grayscale(0.2)',
              top: item.top,
              left: item.left,
            }}
          >
            {item.icon}
          </div>
        ))}
      </div>
    );
  };
  

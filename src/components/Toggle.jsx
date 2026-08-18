import React from 'react';

function Toggle({ isActive, onToggle }) {
  return (
    <div 
      onClick={onToggle} 
      style={{
        width: '50px',
        height: '25px',
        backgroundColor: isActive ? 'green' : 'red', // Only color styles kept
        borderRadius: '15px',
        position: 'relative',
        cursor: 'pointer'
      }}
    >
      <div style={{
        width: '20px',
        height: '20px',
        backgroundColor: 'white',
        borderRadius: '50%',
        position: 'absolute',
        top: '2.5px',
        left: isActive ? '27px' : '3px'
      }} />
    </div>
  );
}

export default Toggle;

import React, { useState } from 'react'; 

function Button({ onClick, children }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button 
      style={{ 
        borderRadius: '40px', 
        backgroundColor: isHovered ? 'red' : '#0a1437', 
        color: 'white', 
        border: '2px solid gray', 
        padding: '12px', 
        margin: '10px',}} 
      onMouseEnter={() => setIsHovered(true)} 
      onMouseLeave={() => setIsHovered(false)} 
      onClick={onClick}
    > 
      {children} 
    </button>
  );
}

export default Button;

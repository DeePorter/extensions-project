import React, { useState } from 'react';
import Toggle from './Toggle.jsx';
import Button from './Button.jsx';

function Card({ id, isActive, name, description, logo, onRemove, onToggle }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div style={{
      border: '1px solid gray',
      backgroundColor: '#202536',
      padding: '12px',    
      borderRadius: '20px',
      maxWidth: '380px',
      width: '100%',
    }}>

      <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
        
        {logo && (
          <img 
            src={logo} 
            alt={`${name} logo`} 
            style={{ 
              display: 'block', 
              width: '60px',     
              height: '60px', 
              objectFit: 'contain',
              flexShrink: 0       
            }} 
          />
        )}

        <div style={{ flex: 1 }}>
          <h3 style={{ margin: '0 0 4px 0' }}>{name}</h3> 
          <p style={{ fontSize: "12px", margin: 0 }}>{description}</p>
        </div>

      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' }}>
        <Button onClick={() => onRemove(id)}>
          Remove
        </Button>
        <Toggle isActive={isActive} onToggle={() => onToggle(id)} />
      </div>
    </div>
  );
}

export default Card;

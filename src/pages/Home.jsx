
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { data as initialData } from '../data.js'; 
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';

export default function Home() {
  const [filter, setFilter] = useState('all');
  const [items, setItems] = useState(initialData);

  function handleRemoveCard(idToRemove) {
    setItems(items.filter((item) => item.id !== idToRemove));
  }

  function handleToggleActive(idToToggle) {
    setItems(items.map((item) => 
      item.id === idToToggle ? { ...item, isActive: !item.isActive } : item
    ));
  }


  const visibleCards = items.filter((item) => {
    if (filter === 'active') return item.isActive;
    if (filter === 'inactive') return !item.isActive;
    return true;
  });

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <h1 style={{ margin: 0 }}>Extensions List</h1>
        <div className="filter-buttons" style={{ display: 'flex', gap: '4px' }}>
          <Button onClick={() => setFilter('all')}>Show All</Button>
          <Button onClick={() => setFilter('active')}>Active</Button>
          <Button onClick={() => setFilter('inactive')}>Inactive</Button>
        </div>
      </div>
      
      <div style={{ margin: '15px 0' }}></div>
      
      <div className="card-container">
        {visibleCards.map((item) => (
          <Card 
            key={item.id} 
            id={item.id} 
            name={item.name} 
            description={item.description} 
            isActive={item.isActive} 
            logo={item.logo} 
            onRemove={handleRemoveCard} 
            onToggle={handleToggleActive} 
          />
        ))}
      </div>
      
      
    </>
  );
}

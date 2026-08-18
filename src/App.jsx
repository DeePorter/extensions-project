import { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom'; 
import { data as initialData } from './data.js';
import Button from './components/Button.jsx';
import Card from './components/Card.jsx';
import './App.css';

function Home({ items, setItems, filter, setFilter, handleRemoveCard, handleToggleActive }) {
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
      
      <div style={{ margin: '15px 0' }}>
       
      </div>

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
       <Link to="/settings" style={{ color: '#38bdf8', textDecoration: 'underline' }}>
          Go to Settings Page
        </Link>
    </>
  );
}

function SettingsPage() {
  return (
    <div>
      <h1>Home</h1>
      <Link to="/" style={{ color: '#38bdf8', textDecoration: 'underline' }}>
        ← Back to Extensions List (Home)
      </Link>
    </div>
  );
}

function App() {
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

  return (
    <div className="app" style={{ backgroundColor: '#0a1437', color: 'white', padding: '20px', minHeight: '100vh' }}>
      <Routes>
        <Route 
          path="/" 
          element={
            <Home 
              items={items}
              setItems={setItems}
              filter={filter}
              setFilter={setFilter}
              handleRemoveCard={handleRemoveCard}
              handleToggleActive={handleToggleActive}
            />
          } 
        />
          <Route path="/" element={<Home />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </div>
  );
  
}

export default App;

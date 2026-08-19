import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home'; 
import './App.css';

function App() {
  return (
    <div className="app" style={{ backgroundColor: '#0a1437', color: 'white', padding: '20px', minHeight: '100vh' }}>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </div>
  );
}

export default App;
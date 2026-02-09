import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import StrategyMath from "./pages/StrategyMath";
import Simulation from "./pages/Simulation";

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ 
        padding: "20px", 
        borderBottom: "1px solid #ddd", 
        display: 'flex', 
        gap: 20,
        backgroundColor: '#f8f9fa'
      }}>
        <Link to="/" style={{ 
          textDecoration: 'none', 
          color: '#007bff', 
          fontWeight: 'bold',
          padding: '10px 15px',
          borderRadius: 5
        }}>
          Dashboard
        </Link>
        <Link to="/simulation" style={{ 
          textDecoration: 'none', 
          color: '#007bff', 
          fontWeight: 'bold',
          padding: '10px 15px',
          borderRadius: 5
        }}>
          Live Simulation
        </Link>
        <Link to="/strategy" style={{ 
          textDecoration: 'none', 
          color: '#007bff', 
          fontWeight: 'bold',
          padding: '10px 15px',
          borderRadius: 5
        }}>
          Strategy & Math
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/simulation" element={<Simulation />} />
        <Route path="/strategy" element={<StrategyMath />} />
      </Routes>
    </BrowserRouter>
  );
}
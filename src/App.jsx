import { useState, useEffect } from 'react';
import Chart from './components/Chart';
import './App.css';

function App() {
  const [charts, setCharts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadCharts = async () => {
      try {
        setLoading(true);
        const response = await fetch('/data.json');
        
        if (!response.ok) {
          throw new Error(`Failed to load data: ${response.status}`);
        }
        
        const data = await response.json();
        setCharts(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error('Error loading charts:', err);
      } finally {
        setLoading(false);
      }
    };

    loadCharts();
  }, []);

  if (loading) {
    return (
      <div className="app">
        <h1>Chart Dashboard</h1>
        <div className="loading">Loading charts...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <h1>Chart Dashboard</h1>
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="app">
      <h1>Chart Dashboard</h1>
      <div className="charts-container">
        {charts.map((chartData, index) => (
          <Chart 
            key={index} 
            chartData={chartData} 
            width={600} 
            height={300} 
          />
        ))}
      </div>
    </div>
  );
}

export default App;
import { useState } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({ lat: -7.0, lon: 110.0, depth: 10 });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    const payload = {
      lat: parseFloat(formData.lat),
      lon: parseFloat(formData.lon),
      depth: parseFloat(formData.depth)
    };
    try {
      const response = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      setResult(data.prediction);
    } catch (error) {
      console.error("Error:", error);
      alert("Error connecting to backend API");
    }
    setLoading(false);
  };

  return (
    <div className="container">
      <header>
        <h1>QuakePredict</h1>
        <p className="subtitle">Earthquake Severity Classification System</p>
      </header>

      <div className="card-container">
        <div className="card">
          <div className="card-header">
            <h2>Input Parameters</h2>
            <p>Enter the coordinates and depth to classify the earthquake.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Latitude</label>
              <input 
                type="number" step="0.01" name="lat" 
                value={formData.lat} onChange={handleChange} 
                placeholder="-7.0"
              />
            </div>
            
            <div className="form-group">
              <label>Longitude</label>
              <input 
                type="number" step="0.01" name="lon" 
                value={formData.lon} onChange={handleChange} 
                placeholder="110.0"
              />
            </div>

            <div className="form-group">
              <label>Depth (km)</label>
              <input 
                type="number" name="depth" 
                value={formData.depth} onChange={handleChange} 
                placeholder="10"
              />
            </div>
            
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Processing...' : 'Run Prediction Model'}
            </button>
          </form>
        </div>

        {/* Results Section */}
        {result && (
          <div className={`result-card ${result}`}>
            <div className="result-header">Prediction Result</div>
            <div className="result-main">{result}</div>
            <div className="result-description">
              {result === 'Strong' && "⚠️ High Danger: Potential for severe structural damage."}
              {result === 'Moderate' && "🔸 Moderate Risk: Felt by everyone; slight damage possible."}
              {result === 'Light' && "🔹 Low Risk: Often felt, but rarely causes damage."}
              {result === 'Minor' && "✅ Minimal Risk: Rarely felt, recorded only by seismographs."}
            </div>
          </div>
        )}
      </div>
      
      <div className="footer-link">
        <p>Want to see historical data? <a href="http://localhost:8088" target="_blank" rel="noreferrer">Open Superset Dashboard &rarr;</a></p>
      </div>
    </div>
  )
}

export default App
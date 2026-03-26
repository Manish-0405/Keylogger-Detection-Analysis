import React, { useState } from 'react';
import './App.css';

// A component for displaying a single threat's details
const ThreatDetails = ({ threat }) => {
  const handleTerminate = (pid) => {
    alert(`Terminate functionality not yet implemented for PID: ${pid}`);
  };

  const handleIgnore = (name) => {
    alert(`Ignore functionality not yet implemented for process: ${name}`);
  };

  return (
    <div className={`threat-details threat-level-${threat.threatLevel.toLowerCase()}`}>
      <div className="threat-header">
        <h4>{threat.name} <span className="pid">(PID: {threat.pid})</span></h4>
        <span className="threat-level-badge">{threat.threatLevel}</span>
      </div>
      <p><strong>Path:</strong> {threat.path || 'N/A'}</p>
      <p><strong>Suspicion Score:</strong> {threat.suspicionScore}</p>
      <p><strong>Reasons Detected:</strong></p>
      <ul>
        {threat.reasons.map((reason, index) => <li key={index}>{reason}</li>)}
      </ul>
      <div className="threat-actions">
        <button onClick={() => handleIgnore(threat.name)} className="action-button ignore">Ignore</button>
        <button onClick={() => handleTerminate(threat.pid)} className="action-button terminate">Terminate</button>
      </div>
    </div>
  );
};

function App() {
  const [threats, setThreats] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [scanStatus, setScanStatus] = useState([]);
  const [scanComplete, setScanComplete] = useState(false);
  const [scanError, setScanError] = useState(null);

  const handleScan = async () => {
    setIsLoading(true);
    setScanComplete(false);
    setThreats([]);
    setScanError(null);
    setScanStatus([`[${new Date().toLocaleTimeString()}] Initializing scan...`]);

    try {
      addStatusMessage("Collecting system process data via Python agent...");
      const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/api/scan`, { method: 'POST' });
      const data = await response.json();
      if (!response.ok) { throw new Error('Backend responded with an error'); }
      
      addStatusMessage("Data received. Forwarding to Java analysis service...");
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      addStatusMessage("Java analysis complete. Rendering report...");
      setThreats(data);
      
    } catch (error) {
      addStatusMessage(`ERROR: Scan failed! ${error.message}`);
      console.error("Scan failed:", error);
      setScanError(error.message);
    } finally {
      setIsLoading(false);
      setScanComplete(true);
      addStatusMessage("Scan process finished.");
    }
  };

  const addStatusMessage = (message) => {
    setScanStatus((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${message}`]);
  };

  const getResultClass = () => {
    if (!scanComplete) return "";
    if (threats.length > 0) return "results-threat";
    return "results-safe";
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1><span className="ascii-art">&gt;_</span> Keylogger Detector <span className="shield">🛡️</span></h1>
        <p className="subtitle">Secure your system. Initiate a deep scan for hidden threats.</p>
        <button onClick={handleScan} disabled={isLoading} className="scan-button">
          {isLoading ? 'Scanning System...' : 'Initiate Scan'}
        </button>

        <div className="terminal-container">
          <div className="terminal-header">
            <span className="terminal-dot red"></span>
            <span className="terminal-dot yellow"></span>
            <span className="terminal-dot green"></span>
            <span className="terminal-title">SCAN_LOG.sh</span>
          </div>
          <div className="terminal-body">
            {scanStatus.map((msg, index) => <p key={index} className="terminal-line">{msg}</p>)}
            {isLoading && <p className="terminal-line blinking-cursor">_</p>}
          </div>
        </div>

        {scanComplete && (
          <div className={`results-final ${getResultClass()}`}>
            <h2>Final Scan Report:</h2>
            <div className="final-result-body">
              {scanError ? (
                <p className="no-threats-message" style={{color: '#ff4444'}}>❌ Scan Failed: {scanError}</p>
              ) : threats.length > 0 ? (
                threats.map(threat => <ThreatDetails key={threat.pid} threat={threat} />)
              ) : (
                <p className="no-threats-message">✅ No suspicious processes found.</p>
              )}
            </div>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;
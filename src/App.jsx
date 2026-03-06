import { useState, useRef, useEffect } from 'react';
import './index.css';

function App() {
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(3);
  const [isConfigured, setIsConfigured] = useState(false);
  const [values, setValues] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const inputRef = useRef(null);

  const handleConfigure = (e) => {
    e.preventDefault();
    if (rows > 0 && cols > 0) {
      setValues([]);
      setIsConfigured(true);
    }
  };

  const handleInputSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Check if table is full
    const maxItems = rows * cols;

    setValues(prev => {
      // Add to front of array (pushing previous values to the right)
      const newValues = [inputValue, ...prev];
      // Truncate to max size
      return newValues.length > maxItems ? newValues.slice(0, maxItems) : newValues;
    });

    setInputValue('');
  };

  // Focus input when moving to grid view
  useEffect(() => {
    if (isConfigured && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isConfigured]);

  const maxItems = rows * cols;
  const isFull = values.length >= maxItems;

  const getValueColorClass = (val) => {
    if (!val) return '';
    const num = parseFloat(val);
    if (isNaN(num)) return '';
    if (num >= 1 && num < 2) return 'text-blue';
    if (num >= 2 && num < 10) return 'text-purple';
    if (num >= 10) return 'text-pink';
    return '';
  };

  return (
    <div className="app-container">
      {!isConfigured ? (
        <div className="glass-panel">
          <h1>Grid Setup</h1>
          <p className="subtitle">Define the dimensions of your value grid</p>

          <form onSubmit={handleConfigure}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="rows">Rows</label>
                <input
                  type="number"
                  id="rows"
                  min="1"
                  max="10"
                  value={rows}
                  onChange={(e) => setRows(parseInt(e.target.value) || '')}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="cols">Columns</label>
                <input
                  type="number"
                  id="cols"
                  min="1"
                  max="10"
                  value={cols}
                  onChange={(e) => setCols(parseInt(e.target.value) || '')}
                  required
                />
              </div>
            </div>
            <button type="submit">Create Grid</button>
          </form>
        </div>
      ) : (
        <div className="glass-panel">
          <div className="header-actions">
            <button className="back-btn" onClick={() => setIsConfigured(false)}>
              ← Reset
            </button>
            <div className={`status-badge ${isFull ? 'full' : ''}`}>
              {isFull ? 'Grid Full' : `${values.length} / ${maxItems} Filled`}
            </div>
          </div>

          <h1>Enter Values</h1>
          <p className="subtitle">
            Values will be pushed from the first cell across the rows
          </p>

          <form onSubmit={handleInputSubmit} className="form-group">
            <input
              ref={inputRef}
              type="text"
              placeholder={isFull ? "Grid is full" : "Type a value and press Enter..."}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isFull}
              maxLength="5"
            />
          </form>

          <div
            className="grid-container"
            style={{
              gridTemplateColumns: `repeat(${cols}, 1fr)`,
              maxWidth: `${cols * 80}px`
            }}
          >
            {Array.from({ length: maxItems }).map((_, index) => {
              const val = values[index];
              const isNewest = index === 0 && values.length > 0;
              const colorClass = getValueColorClass(val);
              return (
                <div
                  key={index}
                  className={`grid-cell ${val ? 'has-value' : ''} ${isNewest ? 'new-value' : ''}`}
                >
                  {val && <span className={`value-enter ${colorClass}`} key={`${val}-${index}`}>{val}</span>}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

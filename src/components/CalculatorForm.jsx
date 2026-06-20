import { GST_RATES } from '../App';

export default function CalculatorForm({ 
  amount, 
  handleAmountChange, 
  error, 
  gstRate, 
  setGstRate, 
  mode, 
  setMode 
}) {
  return (
    <div className="calculator-body">
      <div className="mode-toggle">
        <button 
          className={`mode-btn ${mode === 'exclusive' ? 'active' : ''}`}
          onClick={() => setMode('exclusive')}
        >
          Exclusive (Add GST)
        </button>
        <button 
          className={`mode-btn ${mode === 'inclusive' ? 'active' : ''}`}
          onClick={() => setMode('inclusive')}
        >
          Inclusive (Remove GST)
        </button>
      </div>

      <div className="input-group">
        <label htmlFor="amount">Original Amount</label>
        <div className="input-wrapper">
          <span className="currency-symbol">₹</span>
          <input
            type="number"
            id="amount"
            className={`amount-input ${error ? 'invalid' : ''}`}
            placeholder="0.00"
            value={amount}
            onChange={handleAmountChange}
            min="0"
            step="any"
          />
        </div>
        {error && <span className="error-message">{error}</span>}
      </div>

      <div className="input-group">
        <label>GST Rate (%)</label>
        <div className="gst-options">
          {GST_RATES.map((rate) => (
            <button
              key={rate}
              className={`gst-btn ${gstRate === rate ? 'active' : ''}`}
              onClick={() => setGstRate(rate)}
              aria-label={`${rate}% GST`}
            >
              {rate}%
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

import { formatCurrency } from '../utils/format';

export default function History({ history, clearHistory }) {
  if (!history || history.length === 0) {
    return null;
  }

  return (
    <div className="history-section">
      <div className="history-header">
        <h3>Calculation History</h3>
        <button className="clear-btn" onClick={clearHistory}>
          Clear History
        </button>
      </div>
      <div className="history-list">
        {history.map((item) => (
          <div key={item.id} className="history-card">
            <div className="history-card-header">
              <span className="history-mode">{item.mode === 'exclusive' ? 'Exclusive' : 'Inclusive'}</span>
              <span className="history-date">{item.date}</span>
            </div>
            <div className="history-card-body">
              <div className="history-col">
                <span className="history-label">Original</span>
                <span className="history-value">{formatCurrency(item.amount)}</span>
              </div>
              <div className="history-col">
                <span className="history-label">GST ({item.gstRate}%)</span>
                <span className="history-value text-accent">{formatCurrency(item.gstAmount)}</span>
              </div>
              <div className="history-col">
                <span className="history-label">Total</span>
                <span className="history-value text-success">{formatCurrency(item.totalAmount)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

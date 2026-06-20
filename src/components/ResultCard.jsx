import { useState } from 'react';
import { formatCurrency } from '../utils/format';

export default function ResultCard({ amount, gstRate, gstAmount, totalAmount, mode }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const summary = `GST Calculation Summary:
Original Amount: ₹${amount || '0.00'}
Mode: ${mode === 'exclusive' ? 'Exclusive (GST Added)' : 'Inclusive (GST Removed)'}
GST Rate: ${gstRate}%
GST Amount: ${formatCurrency(gstAmount)}
CGST (50%): ${formatCurrency(gstAmount / 2)}
SGST (50%): ${formatCurrency(gstAmount / 2)}
Final Amount: ${formatCurrency(totalAmount)}
`;
    navigator.clipboard.writeText(summary).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const isInclusive = mode === 'inclusive';
  const displayAmount = amount && !isNaN(amount) ? Number(amount) : 0;
  
  // For inclusive, the "Original Amount" entered is actually the final total
  // And the calculated base is Total - GST. Let's just show what was given clearly.
  const baseLabel = isInclusive ? 'Amount (excl. GST)' : 'Original Amount';
  const baseValue = isInclusive ? totalAmount - gstAmount : displayAmount;
  
  const finalLabel = isInclusive ? 'Total Amount (entered)' : 'Final Amount';
  const finalValue = isInclusive ? displayAmount : totalAmount;

  return (
    <div className="results">
      <div className="result-row">
        <span className="result-label">{baseLabel}</span>
        <span className="result-value">{formatCurrency(baseValue)}</span>
      </div>
      
      <div className="result-row">
        <span className="result-label">GST Rate</span>
        <span className="result-value">{gstRate}%</span>
      </div>

      <div className="result-row">
        <span className="result-label">Total GST Amount</span>
        <span className="result-value">{formatCurrency(gstAmount)}</span>
      </div>

      <div className="result-row sub-row">
        <span className="result-label">CGST (50%)</span>
        <span className="result-value">{formatCurrency(gstAmount / 2)}</span>
      </div>

      <div className="result-row sub-row">
        <span className="result-label">SGST (50%)</span>
        <span className="result-value">{formatCurrency(gstAmount / 2)}</span>
      </div>

      <div className="result-row total">
        <span className="result-label">{finalLabel}</span>
        <span className="result-value">{formatCurrency(finalValue)}</span>
      </div>

      <button className={`copy-btn ${copied ? 'copied' : ''}`} onClick={handleCopy}>
        {copied ? '✓ Copied to Clipboard' : 'Copy Summary'}
      </button>
    </div>
  );
}

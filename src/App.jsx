import { useState, useMemo, useEffect } from 'react';
import './index.css';
import CalculatorForm from './components/CalculatorForm';
import ResultCard from './components/ResultCard';
import History from './components/History';
import Footer from './components/Footer';

export const GST_RATES = [5, 12, 18, 28];

function App() {
  const [amount, setAmount] = useState('');
  const [gstRate, setGstRate] = useState(18); // Default to 18%
  const [mode, setMode] = useState('exclusive'); // 'exclusive' or 'inclusive'
  const [error, setError] = useState('');
  const [history, setHistory] = useState([]);

  // Load history from localStorage on initial render
  useEffect(() => {
    const savedHistory = localStorage.getItem('gst_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error('Failed to parse history');
      }
    }
  }, []);

  // Save history to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('gst_history', JSON.stringify(history));
  }, [history]);

  // Calculate values instantly when inputs change
  const { gstAmount, totalAmount } = useMemo(() => {
    if (!amount || isNaN(amount) || Number(amount) < 0) {
      return { gstAmount: 0, totalAmount: 0 };
    }
    
    const base = Number(amount);
    let calculatedGst = 0;
    let total = 0;

    if (mode === 'exclusive') {
      // Add GST to the original amount
      calculatedGst = (base * gstRate) / 100;
      total = base + calculatedGst;
    } else {
      // Remove GST from the total amount
      // The entered amount is considered the Total Amount
      calculatedGst = base - (base * (100 / (100 + gstRate)));
      total = base;
    }
    
    return {
      gstAmount: calculatedGst,
      totalAmount: total
    };
  }, [amount, gstRate, mode]);

  const handleAmountChange = (e) => {
    const val = e.target.value;
    
    if (val !== '' && (isNaN(val) || Number(val) < 0)) {
      setError('Please enter a valid positive number');
    } else {
      setError('');
    }
    
    setAmount(val);
  };

  const saveCalculation = () => {
    if (!amount || isNaN(amount) || Number(amount) <= 0) return;

    const newCalc = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      mode,
      amount: Number(amount),
      gstRate,
      gstAmount,
      totalAmount
    };

    setHistory(prev => {
      const updated = [newCalc, ...prev].slice(0, 5); // Keep last 5
      return updated;
    });
  };

  // We can automatically save to history if user stops typing for 1 second
  useEffect(() => {
    const timer = setTimeout(() => {
      saveCalculation();
    }, 1000);
    return () => clearTimeout(timer);
  }, [amount, gstRate, mode, gstAmount, totalAmount]);

  const handleReset = () => {
    setAmount('');
    setGstRate(18);
    setMode('exclusive');
    setError('');
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="app-container">
      <main className="calculator-wrapper">
        <div className="header">
          <h1>GST Calculator</h1>
          <p>Instantly calculate GST for your business</p>
        </div>

        <CalculatorForm 
          amount={amount}
          handleAmountChange={handleAmountChange}
          error={error}
          gstRate={gstRate}
          setGstRate={setGstRate}
          mode={mode}
          setMode={setMode}
        />

        <ResultCard 
          amount={amount}
          gstRate={gstRate}
          gstAmount={gstAmount}
          totalAmount={totalAmount}
          mode={mode}
        />

        <div className="actions">
          <button className="reset-btn" onClick={handleReset}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            Reset Calculator
          </button>
        </div>
      </main>

      <History history={history} clearHistory={clearHistory} />

      <Footer />
    </div>
  );
}

export default App;

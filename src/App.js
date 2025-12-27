import React, { useState } from 'react';
import './App.css';

function App() {
  const [salesPrice, setSalesPrice] = useState('');
  const [cogs, setCogs] = useState('');
  const [shipping, setShipping] = useState('');
  const [fbaFees, setFbaFees] = useState('');
  
  const parseNum = (val) => parseFloat(val) || 0;
  const profit = parseNum(salesPrice) - parseNum(cogs) - parseNum(shipping) - parseNum(fbaFees);

  return (
    <div className="App">
      <div className="fba-container">
        <h1>FBA Calculator</h1>
        <form className="fba-form" onSubmit={e => e.preventDefault()}>
          <label>
            Sales Price
            <input type="number" min="0" step="0.01" value={salesPrice} onChange={e => setSalesPrice(e.target.value)} placeholder="$" />
          </label>
          <label>
            Cost of Goods Sold
            <input type="number" min="0" step="0.01" value={cogs} onChange={e => setCogs(e.target.value)} placeholder="$" />
          </label>
          <label>
            Shipping Cost
            <input type="number" min="0" step="0.01" value={shipping} onChange={e => setShipping(e.target.value)} placeholder="$" />
          </label>
          <label>
            FBA Fees
            <input type="number" min="0" step="0.01" value={fbaFees} onChange={e => setFbaFees(e.target.value)} placeholder="$" />
          </label>
        </form>
        <div className="fba-result">
          <div className="result-box">
  <div className="result-row">
    <span>Net Profit</span>
    <span className={profit >= 0 ? 'profit' : 'loss'}>${profit.toFixed(2)}</span>
  </div>
  <div className="result-row">
    <span>Net Margin</span>
    <span>{salesPrice ? ((profit / parseNum(salesPrice)) * 100).toFixed(2) : '0.00'}%</span>
  </div>
  <div className="result-row">
    <span>ROI</span>
    <span>{(parseNum(cogs) + parseNum(shipping) + parseNum(fbaFees)) ? ((profit / (parseNum(cogs) + parseNum(shipping) + parseNum(fbaFees))) * 100).toFixed(2) : '0.00'}%</span>
  </div>
</div>
        </div>
      </div>
    </div>
  );
}

export default App;

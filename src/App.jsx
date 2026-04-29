import './App.css'
import { useState } from "react";

function App() {
//STATE

//INPUTS
 const [amountDue, setAmountDue] = useState("");
const [amountTendered, setAmountTendered] = useState("");
//RESULTS
const [changeDue, setChangeDue] = useState(null);
const [currencyBreakdown, setCurrencyBreakdown] = useState(null);

function makeChange(total, tendered) {
  let diff = Math.round((tendered - total) * 100); // change in cents

  const denominations = {
    Twenties: 2000,
    Tens: 1000,
    Fives: 500,
    Ones: 100,
    Quarters: 25,
    Dimes: 10,
    Nickels: 5,
    Pennies: 1,
  };

  let result = {};

  for (let key in denominations) {
    const value = denominations[key];

    result[key] = Math.floor(diff / value); // how many fit
    diff = diff % value;                   // leftover
  }

  return result;
}
function handleCalculate() {
  const total = Number(amountDue);
  const tendered = Number(amountTendered);

  const breakdown = makeChange(total, tendered);

  setCurrencyBreakdown(breakdown);
  setChangeDue(tendered - total);
}
//CHILDREN DECLARATION
  return (
    <div>
    <div className="app-container">
    <h1>Change Calculator</h1>
   <div className="panel">
   <InputPanel
                amountDue={amountDue}
                setAmountDue={setAmountDue}
                amountTendered={amountTendered}
                setAmountTendered={setAmountTendered}
                onCalculate={handleCalculate}
                />
</div>
   <div className="panel">
  <OutputPanel
          changeDue={changeDue}
          currencyBreakdown={currencyBreakdown}
/>
</div>
</div>
</div>
  );
  }
//CHILD1AKES USER INPUT AND CALLS HANDLECALC FUNCTION
function InputPanel({amountDue,setAmountDue,amountTendered,setAmountTendered,onCalculate}){
  
  return( <div className = "inputs">
      <input
        data-testid="amountDue"
        id="amountDue"
        value={amountDue}
        onChange={(e) => setAmountDue(e.target.value)}
        placeholder="Amount Due"
      />

      <input
        data-testid="amountReceived"
        id="amountReceived"
        value={amountTendered}
        onChange={(e) => setAmountTendered(e.target.value)}
        placeholder="Amount Received"
      />

      <button
        data-testid="calculate"
        onClick={onCalculate}>
        Calculate</button>
    </div>);
};
//CHILD2>DISPLAYS OUTPUT PANEL
function OutputPanel({changeDue, currencyBreakdown}){
    if (changeDue === null) return null;
     const isOwed = changeDue < 0;
  return( <div className="output-container">
      <h2 className ="output-title">
        {isOwed
          ? `Additional money owed is $${Math.abs(changeDue).toFixed(2)}`
          : `The total change due is $${changeDue.toFixed(2)}`
        }
        </h2>
      <div className="tiles">
      {currencyBreakdown && Object.entries(currencyBreakdown).map(([key, value]) => (
      <div key={key} 
      data-testid={key.toLowerCase()}>
      <div className="tile-name">{key}</div>
      <div className="tile-value">{value}</div>
      </div>
      ))}
      </div>
    </div>
    )
};
export default App

import React, { useState } from 'react';
import './App.css';

function App() {

  const [display, setDisplay] = useState('');

  const handleClick = (value) => {
    setDisplay(display + value);
  };

  const clearDisplay = () => {
    setDisplay('');
  };

  const calculate = () => {
    try {
      if (!display || !/^[0-9+\-*/.() ]+$/.test(display)) {
        setDisplay('Error');
        return;
      }

      const result = Function(
        '"use strict"; return (' + display + ')'
      )();

      setDisplay(
        Number.isFinite(result) ? String(result) : 'Error'
      );

    } catch {
      setDisplay('Error');
    }
  };

  return (
    <div className="container">

      <div className="calculator">

        <h2>Simple Calculator</h2>

        <input
          type="text"
          value={display}
          placeholder="0"
          readOnly
        />

        <div className="buttons">

          <button className="clear" onClick={clearDisplay}>AC</button>
          <button onClick={() => handleClick('/')}>÷</button>
          <button onClick={() => handleClick('*')}>×</button>
          <button onClick={() => handleClick('-')}>−</button>

          <button onClick={() => handleClick('7')}>7</button>
          <button onClick={() => handleClick('8')}>8</button>
          <button onClick={() => handleClick('9')}>9</button>
          <button onClick={() => handleClick('+')}>+</button>

          <button onClick={() => handleClick('4')}>4</button>
          <button onClick={() => handleClick('5')}>5</button>
          <button onClick={() => handleClick('6')}>6</button>
          <button onClick={() => handleClick('.')}>.</button>

          <button onClick={() => handleClick('1')}>1</button>
          <button onClick={() => handleClick('2')}>2</button>
          <button onClick={() => handleClick('3')}>3</button>
          <button className="equal" onClick={calculate}>=</button>

          <button className="zero" onClick={() => handleClick('0')}>0</button>

        </div>

      </div>

    </div>
  );
}

export default App;
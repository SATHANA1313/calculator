
# calculator
# Ex04 Simple Calculator - React Project

## Name : SATHANA V
## Reg No :212224220091

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM

## app.jsx
```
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
```
## app.css
```
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

.calculator {
  background: #222;
  padding: 25px;
  border-radius: 15px;
  width: 300px;
  box-shadow: 0 5px 20px rgba(0,0,0,0.3);
}

h2 {
  color: white;
  text-align: center;
  margin-bottom: 20px;
}

input {
  width: 100%;
  height: 55px;
  box-sizing: border-box;
  margin-bottom: 15px;
  font-size: 25px;
  text-align: right;
  padding: 10px;
  border: none;
  border-radius: 8px;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

button {
  height: 55px;
  font-size: 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  background: #eee;
}

button:hover {
  background: #ccc;
}

.clear {
  background: orange;
}

.equal {
  background: #2196F3;
  color: white;
}

.zero {
  grid-column: span 4;
}
```
## index.css
```
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: linear-gradient(135deg, #667eea, #764ba2);
}
```



## OUTPUT
![alt text](image.png)
![alt text](image-1.png)

## RESULT
The program for developing a simple calculator in React.js is executed successfully.

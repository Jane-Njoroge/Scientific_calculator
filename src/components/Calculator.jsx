import { useState } from 'react';
import * as math from 'mathjs';
import Display from './Display';
import Button from './Button';

export default function Calculator() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const [history, setHistory] = useState('');
  const [isRadians, setIsRadians] = useState(true);

  const handleClick = (value) => {
    if (value === '=') {
      try {
        // Replace visual representations with math.js compatible syntax
        let expression = input
          .replace(/π/g, 'pi')
          .replace(/√/g, 'sqrt')
          .replace(/\^/g, '^')
          .replace(/x²/g, '^2')
          .replace(/x³/g, '^3')
          .replace(/eˣ/g, 'exp')
          .replace(/10ˣ/g, '10^');
        
        const evalResult = math.evaluate(expression);
        setResult(evalResult);
        setHistory(input);
        setInput('');
      } catch {
        setResult('Error');
      }
    } else if (value === 'AC' || value === 'C') {
      setInput('');
      setResult('');
      setHistory('');
    } else if (value === '⌫') {
      setInput(input.slice(0, -1));
    } else if (value === '±') {
      setInput(input.startsWith('-') ? input.slice(1) : `-${input}`);
    } else if (value === '1/x') {
      setInput(`1/(${input})`);
    } else if (value === 'x²') {
      setInput(`(${input})^2`);
    } else if (value === 'x³') {
      setInput(`(${input})^3`);
    } else if (value === 'xʸ') {
      setInput(`${input}^`);
    } else if (value === '10ˣ') {
      setInput(`10^(${input})`);
    } else if (value === 'eˣ') {
      setInput(`exp(${input})`);
    } else if (value === 'π' || value === 'e') {
      setInput(input + value);
    } else if (['sin', 'cos', 'tan', 'log', 'ln', '√', '!'].includes(value)) {
      // Handle functions with parentheses
      setInput(input + value + '(');
    } else if (value === 'RAD') {
      setIsRadians(!isRadians);
    } else {
      setInput(input + value);
    }
  };

  // Scientific functions (left panel)
  const scientificButtons = [
    ['sin', 'cos', 'tan'],
    ['log', 'ln', '√'],
    ['π', 'e', 'x²'],
    ['x³', 'xʸ', '10ˣ'],
    ['eˣ', '1/x', '!'],
    ['(', ')', '±'],
  ];

  // Main buttons (right panel)
  const mainButtons = [
    ['AC', '⌫', '%', '/'],
    ['7', '8', '9', '*'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['RAD', '0', '.', '='],
  ];

  return (
    <div className="w-full max-w-md bg-black rounded-2xl shadow-xl overflow-hidden">
      <Display input={input} result={result} history={history} />
      
      <div className="grid grid-cols-4 gap-2 p-4 bg-black">
        {/* Left column for scientific functions */}
        <div className="col-span-3 grid grid-cols-3 gap-2">
          {scientificButtons.flat().map((btn) => (
            <Button 
              key={btn} 
              value={btn} 
              onClick={handleClick}
              isActive={btn === 'RAD' && isRadians}
              className={btn === 'RAD' && isRadians ? 'bg-blue-500' : ''}
            />
          ))}
        </div>
        
        {/* Right column for numbers and operators */}
        <div className="col-span-1 grid grid-rows-5 gap-2">
          {mainButtons.flat().map((btn) => (
            <Button 
              key={btn} 
              value={btn} 
              onClick={handleClick}
              className={
                btn === '=' ? 'bg-amber-600 hover:bg-amber-700' : 
                btn === 'AC' || btn === '⌫' ? 'bg-gray-500 hover:bg-gray-600' : 
                ''
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}
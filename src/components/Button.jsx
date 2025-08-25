export default function Button({ value, onClick, className = '', isActive = false }) {
  const isOperator = ['+', '-', '*', '/', '='].includes(value);
  const isSpecial = ['C', 'AC', '⌫'].includes(value);
  const isScientific = [
    'sin', 'cos', 'tan', 'log', 'ln', 'π', 'e', 'x²', 'x³', 'xʸ', 
    '10ˣ', 'eˣ', '√', '(', ')', '!', '1/x', '±'
  ].includes(value);
  const isNumber = !isOperator && !isSpecial && !isScientific && value !== '.';
  
  // Special styling for active function buttons
  const activeClass = isActive ? 'ring-2 ring-blue-500 ring-inset' : '';

  return (
    <button
      className={`flex items-center justify-center text-lg font-medium rounded-full transition-all
        ${isOperator 
          ? 'bg-amber-500 hover:bg-amber-600 text-white' 
          : isSpecial
            ? 'bg-red-400 hover:bg-red-500 text-white'
            : isScientific
              ? `bg-gray-700 hover:bg-gray-600 text-white ${activeClass}`
              : isNumber
                ? 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
        } ${className}`}
      onClick={() => onClick(value)}
    >
      {value === '⌫' ? (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M3 12l6.414 6.414a2 2 0 001.414.586H19a2 2 0 002-2V7a2 2 0 00-2-2h-8.172a2 2 0 00-1.414.586L3 12z" />
        </svg>
      ) : (
        value
      )}
    </button>
  );
}
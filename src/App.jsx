import Calculator from './components/Calculator.jsx';
import './App.css';

function App() {
  return (
    <div className="App min-h-screen bg-gradient-to-br from-gray-900 to-black flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-4 text-white">Scientific Calculator</h1>
        <Calculator />
      </div>
    </div>
  );
}

export default App;
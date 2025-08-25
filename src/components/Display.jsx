export default function Display({ input, result, history }) {
  return (
    <div className="bg-black p-5 rounded-t-2xl text-right">
      {/* History display */}
      <div className="text-gray-400 text-sm min-h-[20px] mb-1">
        {history}
      </div>
      
      {/* Current input */}
      <div className="text-gray-300 text-xl min-h-[28px] mb-2 break-all">
        {input || '0'}
      </div>
      
      {/* Result display */}
      <div className="text-white text-4xl font-light min-h-[48px] overflow-x-auto whitespace-nowrap scrollbar-hide">
        {result || '0'}
      </div>
    </div>
  );
}
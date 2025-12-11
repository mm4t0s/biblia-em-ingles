import { Search, Lightbulb, Star } from "lucide-react";

const WordSearchPage = () => {
  const words = [
    { word: "LOVE", color: "bg-love/20 border-love" },
    { word: "FAITH", color: "bg-purple/20 border-purple" },
    { word: "PEACE", color: "bg-heaven/20 border-heaven" },
    { word: "HOPE", color: "bg-growth/20 border-growth" },
    { word: "LIGHT", color: "bg-light/20 border-light" },
    { word: "PRAYER", color: "bg-teal/20 border-teal" },
    { word: "GOD", color: "bg-orange/20 border-orange" },
    { word: "JESUS", color: "bg-pink/20 border-pink" }
  ];

  const grid = [
    ['L', 'O', 'V', 'E', 'P', 'R', 'A', 'Y', 'E', 'R'],
    ['I', 'F', 'A', 'I', 'T', 'H', 'O', 'P', 'L', 'G'],
    ['G', 'O', 'D', 'S', 'P', 'E', 'A', 'C', 'E', 'R'],
    ['H', 'O', 'P', 'E', 'A', 'T', 'R', 'U', 'I', 'A'],
    ['T', 'R', 'U', 'T', 'H', 'G', 'R', 'A', 'C', 'E'],
    ['J', 'E', 'S', 'U', 'S', 'L', 'I', 'G', 'H', 'T'],
  ];

  const colors = ['bg-love/10', 'bg-heaven/10', 'bg-light/10', 'bg-growth/10', 'bg-purple/10', 'bg-pink/10'];

  return (
    <div className="h-full flex flex-col justify-start space-y-2 sm:space-y-3 px-1 sm:px-2 overflow-y-auto">
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <div className="bg-gradient-to-r from-orange to-light p-1.5 sm:p-2 rounded-lg sm:rounded-xl">
          <Search className="h-4 w-4 sm:h-6 sm:w-6 text-foreground" />
        </div>
        <h2 className="text-lg sm:text-2xl font-black bg-gradient-to-r from-orange to-light text-transparent bg-clip-text text-center">
          🔍 Caça-Palavras Bíblico!
        </h2>
      </div>

      <div className="bg-gradient-to-r from-light/20 to-orange/10 p-1.5 sm:p-2 rounded-lg sm:rounded-xl flex items-center justify-center gap-1 sm:gap-2">
        <Lightbulb className="h-3 w-3 sm:h-5 sm:w-5 text-light flex-shrink-0" />
        <p className="text-[9px] sm:text-xs text-foreground text-center">
          Encontre as palavras! Podem estar na horizontal (→) ou vertical (↓). Circule quando encontrar! 🎯
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        <div className="space-y-1.5 sm:space-y-2">
          <h3 className="text-[10px] sm:text-sm font-bold text-foreground text-center bg-primary/10 py-0.5 sm:py-1 rounded-lg flex items-center justify-center gap-1">
            <Star className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
            Palavras:
          </h3>
          <div className="grid grid-cols-2 gap-1">
            {words.map((item, index) => (
              <div
                key={index}
                className={`${item.color} border p-1 sm:p-2 rounded-lg sm:rounded-xl text-center font-black text-[10px] sm:text-sm`}
              >
                {item.word}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card p-1.5 sm:p-3 rounded-lg sm:rounded-xl border-2 sm:border-4 border-primary/20 shadow-lg">
          <div className="grid gap-0.5" style={{ gridTemplateColumns: `repeat(${grid[0].length}, 1fr)` }}>
            {grid.map((row, rowIndex) =>
              row.map((letter, colIndex) => (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  className={`aspect-square ${colors[(rowIndex + colIndex) % colors.length]} border border-primary/10 rounded flex items-center justify-center`}
                >
                  <span className="text-[8px] sm:text-sm font-black text-foreground">{letter}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-growth/20 to-teal/10 p-2 sm:p-3 rounded-lg sm:rounded-xl border-l-4 border-growth flex items-center justify-center gap-2">
        <span className="text-sm sm:text-lg">💡</span>
        <p className="text-[9px] sm:text-xs text-foreground font-medium text-center">
          <strong>Dica:</strong> Comece pela primeira letra de cada palavra!
        </p>
      </div>
    </div>
  );
};

export default WordSearchPage;
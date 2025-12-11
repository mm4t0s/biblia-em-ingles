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
    <div className="h-full flex flex-col justify-start space-y-3 px-2 overflow-y-auto">
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-r from-orange to-light p-2 rounded-xl">
          <Search className="h-6 w-6 text-foreground" />
        </div>
        <h2 className="text-2xl font-black bg-gradient-to-r from-orange to-light text-transparent bg-clip-text">
          🔍 Caça-Palavras Bíblico!
        </h2>
      </div>

      <div className="bg-gradient-to-r from-light/20 to-orange/10 p-2 rounded-xl flex items-start gap-2">
        <Lightbulb className="h-5 w-5 text-light flex-shrink-0" />
        <p className="text-xs text-foreground">
          <strong>Instruções:</strong> Encontre as palavras em inglês escondidas! Elas podem estar na horizontal (→) ou vertical (↓). Circule quando encontrar! 🎯
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-foreground text-center bg-primary/10 py-1 rounded-lg flex items-center justify-center gap-1">
            <Star className="h-4 w-4 text-primary" />
            Palavras para encontrar:
          </h3>
          <div className="grid grid-cols-2 gap-1">
            {words.map((item, index) => (
              <div
                key={index}
                className={`${item.color} border-2 p-2 rounded-xl text-center font-black text-sm hover:scale-105 transition-transform`}
              >
                {item.word}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card p-3 rounded-xl border-4 border-primary/20 shadow-lg">
          <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${grid[0].length}, 1fr)` }}>
            {grid.map((row, rowIndex) =>
              row.map((letter, colIndex) => (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  className={`aspect-square ${colors[(rowIndex + colIndex) % colors.length]} border border-primary/10 rounded flex items-center justify-center hover:bg-primary/20 transition-colors`}
                >
                  <span className="text-sm font-black text-foreground">{letter}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-growth/20 to-teal/10 p-3 rounded-xl border-l-4 border-growth flex items-center gap-2">
        <span className="text-lg">💡</span>
        <p className="text-xs text-foreground font-medium">
          <strong>Dica:</strong> Comece procurando a primeira letra de cada palavra e veja se as outras seguem na mesma direção!
        </p>
      </div>
    </div>
  );
};

export default WordSearchPage;
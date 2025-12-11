import { Grid3X3, Lightbulb } from "lucide-react";

const CrosswordPage = () => {
  const clues = [
    { num: 1, direction: "→", clue: "Deus é _____ (4 letras)", answer: "LOVE" },
    { num: 2, direction: "↓", clue: "Jesus é a _____ (5 letras)", answer: "LIGHT" },
    { num: 3, direction: "→", clue: "Confiar é ter _____ (5 letras)", answer: "FAITH" },
    { num: 4, direction: "↓", clue: "Oramos por _____ (5 letras)", answer: "PEACE" },
    { num: 5, direction: "→", clue: "Deus dá _____ (4 letras)", answer: "HOPE" },
  ];

  const grid = [
    ['1', 'O', 'V', 'E', ' ', '2', ' ', ' '],
    [' ', ' ', ' ', ' ', ' ', 'I', ' ', ' '],
    ['3', 'A', 'I', 'T', 'H', 'G', ' ', ' '],
    [' ', ' ', ' ', ' ', '4', 'H', ' ', ' '],
    ['5', 'O', 'P', 'E', 'E', 'T', ' ', ' '],
    [' ', ' ', ' ', ' ', 'A', ' ', ' ', ' '],
    [' ', ' ', ' ', ' ', 'C', ' ', ' ', ' '],
    [' ', ' ', ' ', ' ', 'E', ' ', ' ', ' '],
  ];

  return (
    <div className="h-full flex flex-col justify-start space-y-2 sm:space-y-3 px-1 sm:px-2 overflow-y-auto">
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <div className="bg-gradient-to-r from-purple to-primary p-1.5 sm:p-2 rounded-lg sm:rounded-xl">
          <Grid3X3 className="h-4 w-4 sm:h-6 sm:w-6 text-primary-foreground" />
        </div>
        <h2 className="text-lg sm:text-2xl font-black bg-gradient-to-r from-purple to-primary text-transparent bg-clip-text text-center">
          ✏️ Palavras Cruzadas!
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        <div className="space-y-1 sm:space-y-2">
          <h3 className="text-[10px] sm:text-sm font-bold text-foreground bg-love/20 py-0.5 sm:py-1 px-2 rounded-lg text-center">📝 Dicas:</h3>
          {clues.map((clue, index) => (
            <div key={index} className="bg-card p-1.5 sm:p-2 rounded-lg border-l-4 border-primary text-[9px] sm:text-sm flex items-start gap-1 sm:gap-2">
              <span className="bg-primary text-primary-foreground w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center font-bold text-[8px] sm:text-xs flex-shrink-0">
                {clue.num}{clue.direction}
              </span>
              <span className="text-foreground">{clue.clue}</span>
            </div>
          ))}
        </div>

        <div className="bg-card p-1.5 sm:p-3 rounded-lg sm:rounded-xl border-2 sm:border-4 border-primary/20">
          <div className="grid grid-cols-8 gap-0.5">
            {grid.map((row, rowIndex) =>
              row.map((cell, colIndex) => (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  className={`aspect-square border ${cell === ' ' ? 'bg-muted/30 border-transparent' : 'bg-card border-primary/30'} rounded flex items-center justify-center relative`}
                >
                  {cell !== ' ' && (
                    <>
                      {['1', '2', '3', '4', '5'].includes(cell) && (
                        <span className="absolute top-0 left-0.5 text-[6px] sm:text-[8px] font-bold text-primary">{cell}</span>
                      )}
                      {!['1', '2', '3', '4', '5'].includes(cell) && (
                        <span className="text-[8px] sm:text-xs font-bold text-muted-foreground/30">{cell}</span>
                      )}
                    </>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-light/20 to-orange/10 p-2 sm:p-3 rounded-lg sm:rounded-xl border-l-4 border-light flex items-center justify-center gap-2">
        <Lightbulb className="h-4 w-4 sm:h-5 sm:w-5 text-light" />
        <p className="text-[9px] sm:text-xs text-foreground text-center">
          <strong>Dica:</strong> Complete escrevendo as palavras em INGLÊS!
        </p>
      </div>
    </div>
  );
};

export default CrosswordPage;
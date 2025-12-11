import { Grid3X3, Lightbulb } from "lucide-react";

const CrosswordPage = () => {
  const clues = [
    { num: 1, direction: "→", clue: "Deus é _____ (4 letras)", answer: "LOVE" },
    { num: 2, direction: "↓", clue: "Jesus é a _____ do mundo (5 letras)", answer: "LIGHT" },
    { num: 3, direction: "→", clue: "Confiar em Deus é ter _____ (5 letras)", answer: "FAITH" },
    { num: 4, direction: "↓", clue: "Quando oramos sentimos _____ (5 letras)", answer: "PEACE" },
    { num: 5, direction: "→", clue: "Deus nos dá _____ para o futuro (4 letras)", answer: "HOPE" },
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
    <div className="h-full flex flex-col justify-start space-y-3 px-2 overflow-y-auto">
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-r from-purple to-primary p-2 rounded-xl">
          <Grid3X3 className="h-6 w-6 text-primary-foreground" />
        </div>
        <h2 className="text-2xl font-black bg-gradient-to-r from-purple to-primary text-transparent bg-clip-text">
          ✏️ Palavras Cruzadas Bíblicas!
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-foreground bg-love/20 py-1 px-2 rounded-lg">📝 Dicas:</h3>
          {clues.map((clue, index) => (
            <div key={index} className="bg-card p-2 rounded-lg border-l-4 border-primary text-sm flex items-start gap-2">
              <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0">
                {clue.num}{clue.direction}
              </span>
              <span className="text-foreground">{clue.clue}</span>
            </div>
          ))}
        </div>

        <div className="bg-card p-3 rounded-xl border-4 border-primary/20">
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
                        <span className="absolute top-0 left-0.5 text-[8px] font-bold text-primary">{cell}</span>
                      )}
                      {!['1', '2', '3', '4', '5'].includes(cell) && (
                        <span className="text-xs font-bold text-muted-foreground/30">{cell}</span>
                      )}
                    </>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-light/20 to-orange/10 p-3 rounded-xl border-l-4 border-light flex items-center gap-2">
        <Lightbulb className="h-5 w-5 text-light" />
        <p className="text-xs text-foreground">
          <strong>Dica:</strong> Complete a cruzadinha escrevendo as palavras em INGLÊS nos espaços em branco!
        </p>
      </div>
    </div>
  );
};

export default CrosswordPage;
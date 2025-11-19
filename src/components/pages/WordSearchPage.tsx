const WordSearchPage = () => {
  const words = ["LOVE", "FAITH", "PEACE", "HOPE", "LIGHT", "PRAYER", "GOD", "JESUS"];

  const grid = [
    ['L', 'O', 'V', 'E', 'P', 'R', 'A', 'Y', 'E', 'R'],
    ['I', 'F', 'A', 'I', 'T', 'H', 'O', 'P', 'L', 'G'],
    ['G', 'O', 'D', 'S', 'P', 'E', 'A', 'C', 'E', 'R'],
    ['H', 'O', 'P', 'E', 'A', 'T', 'R', 'U', 'I', 'A'],
    ['T', 'R', 'U', 'T', 'H', 'G', 'R', 'A', 'C', 'E'],
    ['J', 'E', 'S', 'U', 'S', 'L', 'I', 'G', 'H', 'T'],
  ];

  return (
    <div className="h-full flex flex-col justify-center space-y-6 px-4">
      <h2 className="text-4xl font-bold text-primary mb-2">Caça-palavras bíblico em inglês</h2>

      <div className="bg-light/20 p-5 rounded-lg">
        <p className="text-base text-foreground font-medium mb-3">
          🔍 <strong>Instruções:</strong> Encontre as palavras em inglês escondidas no caça-palavras. 
          As palavras podem estar na horizontal (→) ou na vertical (↓). Circule ou pinte quando encontrar!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-primary mb-3">Palavras para encontrar:</h3>
          <div className="grid grid-cols-2 gap-3">
            {words.map((word, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-heaven/20 to-primary/10 p-4 rounded-lg border border-primary/30 text-center"
              >
                <p className="text-xl font-bold text-primary">{word}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card p-6 rounded-xl border-2 border-primary/20">
          <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${grid[0].length}, 1fr)` }}>
            {grid.map((row, rowIndex) =>
              row.map((letter, colIndex) => (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  className="aspect-square bg-gradient-to-br from-heaven/10 to-light/10 border border-primary/20 rounded flex items-center justify-center"
                >
                  <span className="text-lg font-bold text-foreground">{letter}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="bg-love/20 p-5 rounded-lg border-l-4 border-accent">
        <p className="text-base text-foreground font-medium">
          💡 <strong>Dica:</strong> Comece procurando a primeira letra de cada palavra e então veja se as outras 
          letras seguem na mesma direção!
        </p>
      </div>
    </div>
  );
};

export default WordSearchPage;

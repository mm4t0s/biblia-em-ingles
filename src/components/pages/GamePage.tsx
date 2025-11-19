const GamePage = () => {
  const englishWords = ["GOD", "PRAYER", "BIBLE", "LIGHT", "GRACE"];
  const portugueseWords = ["Luz", "Graça", "Deus", "Oração", "Bíblia"];

  return (
    <div className="h-full flex flex-col justify-center space-y-8 px-4">
      <h2 className="text-4xl font-bold text-primary mb-4">
        Jogo – Ligue a palavra em inglês ao seu significado
      </h2>

      <div className="bg-love/10 p-6 rounded-lg mb-6">
        <p className="text-lg text-foreground font-medium">
          🎯 <strong>Instrução:</strong> Ligue cada palavra em inglês ao seu significado em português ou pinte com a mesma cor.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-center text-primary mb-6">Inglês</h3>
          {englishWords.map((word, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-heaven/20 to-primary/10 p-6 rounded-lg border-2 border-primary/30 text-center"
            >
              <p className="text-2xl font-bold text-primary">{word}</p>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-center text-secondary mb-6">Português</h3>
          {portugueseWords.map((word, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-growth/20 to-secondary/10 p-6 rounded-lg border-2 border-secondary/30 text-center"
            >
              <p className="text-2xl font-bold text-secondary">{word}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GamePage;

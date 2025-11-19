const VocabularyPage2 = () => {
  const vocabulary = [
    { english: "PRAYER", portuguese: "Oração" },
    { english: "PEACE", portuguese: "Paz" },
    { english: "LIGHT", portuguese: "Luz" },
    { english: "GRACE", portuguese: "Graça" },
    { english: "HOPE", portuguese: "Esperança" },
  ];

  return (
    <div className="h-full flex flex-col justify-center space-y-8 px-4">
      <h2 className="text-4xl font-bold text-primary mb-4">
        Palavrinhas bíblicas em inglês – Parte 2
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {vocabulary.map((word, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-growth/20 to-love/20 p-8 rounded-xl shadow-md border-2 border-secondary/30 text-center"
          >
            <p className="text-3xl font-bold text-secondary mb-2">{word.english}</p>
            <p className="text-2xl text-foreground">{word.portuguese}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 p-6 bg-muted rounded-lg">
        <p className="text-base text-foreground font-medium">
          🎮 <strong>Instrução:</strong> Use estes cartões como jogo da memória, jogo de associação ou desafio de pronúncia.
        </p>
      </div>
    </div>
  );
};

export default VocabularyPage2;

const ConnectionReflectionPage = () => {
  const verses = [
    "Deus cuida do meu coração e me acalma.",
    "Mesmo no escuro, Jesus está comigo.",
    "Deus me ama todos os dias.",
    "Posso confiar que Deus tem um plano bom para mim.",
    "Jesus me ajuda a não desistir."
  ];

  const words = ["LOVE", "PEACE", "LIGHT", "HOPE", "FAITH"];

  return (
    <div className="h-full flex flex-col justify-start space-y-6 px-4 overflow-y-auto">
      <h2 className="text-3xl font-bold text-primary mb-2">Ligue a palavra em inglês ao versículo certo</h2>

      <div className="bg-light/20 p-5 rounded-lg">
        <p className="text-base text-foreground font-medium">
          🔗 <strong>Instrução:</strong> Leia cada frase e pense: qual palavra em inglês combina melhor com ela? 
          Desenhe uma linha ligando ou escreva a palavra ao lado.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-center text-primary mb-4">Frases bíblicas</h3>
          {verses.map((verse, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-heaven/15 to-light/15 p-5 rounded-lg border-l-4 border-primary min-h-[80px] flex items-center"
            >
              <p className="text-base text-foreground font-medium">{verse}</p>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-bold text-center text-secondary mb-4">Palavras em inglês</h3>
          {words.map((word, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-growth/20 to-secondary/15 p-5 rounded-lg border-2 border-secondary/40 min-h-[80px] flex items-center justify-center"
            >
              <p className="text-2xl font-bold text-secondary">{word}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-love/20 p-6 rounded-xl border-l-4 border-accent space-y-5 mt-6">
        <h3 className="text-xl font-bold text-foreground mb-4">💭 Perguntas para reflexão:</h3>
        
        <div className="space-y-4">
          <div className="bg-card p-5 rounded-lg">
            <p className="font-semibold text-foreground mb-3">
              1. Qual dessas palavras em inglês mais fala com você hoje? Por quê?
            </p>
            <div className="border-b-2 border-dashed border-muted-foreground/30 h-16"></div>
          </div>

          <div className="bg-card p-5 rounded-lg">
            <p className="font-semibold text-foreground mb-3">
              2. Escreva uma pequena oração usando uma das palavras (LOVE, PEACE, LIGHT, HOPE, FAITH):
            </p>
            <div className="space-y-2">
              <div className="border-b-2 border-dashed border-muted-foreground/30 h-12"></div>
              <div className="border-b-2 border-dashed border-muted-foreground/30 h-12"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConnectionReflectionPage;

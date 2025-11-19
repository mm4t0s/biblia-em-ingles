const CompleteSentencesPage = () => {
  const sentences = [
    {
      text: "Deus é _______.",
      options: ["LOVE", "PEACE", "HOPE"]
    },
    {
      text: "Eu posso falar com Deus em _______ todos os dias.",
      options: ["PRAYER", "LIGHT", "GRACE"]
    },
    {
      text: "Jesus traz _______ para o meu coração.",
      options: ["PEACE", "TRUTH", "HOPE"]
    },
    {
      text: "A Bíblia é cheia de _______ de Deus.",
      options: ["TRUTH", "LIGHT", "LOVE"]
    },
    {
      text: "Jesus é a _______ do mundo.",
      options: ["LIGHT", "HOPE", "FAITH"]
    },
    {
      text: "Mesmo quando tenho medo, tenho _______ em Deus.",
      options: ["FAITH", "PRAYER", "PEACE"]
    },
    {
      text: "Deus me dá _______ para enfrentar os dias difíceis.",
      options: ["HOPE", "GRACE", "LOVE"]
    },
    {
      text: "A _______ de Deus é maior do que meus erros.",
      options: ["GRACE", "PEACE", "TRUTH"]
    },
    {
      text: "Quando oro, sinto a _______ de Deus comigo.",
      options: ["PEACE", "LIGHT", "HOPE"]
    },
    {
      text: "Vou confiar em _______ sempre.",
      options: ["GOD", "JESUS", "PRAYER"]
    },
  ];

  return (
    <div className="h-full flex flex-col justify-start space-y-6 px-4 overflow-y-auto">
      <h2 className="text-3xl font-bold text-primary mb-2">Complete com a palavra em inglês certa</h2>

      <div className="bg-light/20 p-5 rounded-lg mb-4">
        <p className="text-base text-foreground font-medium">
          📝 <strong>Instrução:</strong> Leia cada frase e escolha a palavra em inglês que melhor completa o sentido. 
          Escreva a palavra escolhida no espaço em branco.
        </p>
      </div>

      <div className="space-y-5">
        {sentences.map((sentence, index) => (
          <div key={index} className="bg-card p-5 rounded-lg border-l-4 border-primary shadow-sm">
            <p className="text-lg text-foreground mb-3 font-medium">
              {index + 1}. {sentence.text}
            </p>
            <div className="flex flex-wrap gap-3 ml-6">
              {sentence.options.map((option, optIndex) => (
                <span
                  key={optIndex}
                  className="bg-heaven/20 text-primary px-4 py-2 rounded-lg font-semibold border border-primary/30"
                >
                  {option}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompleteSentencesPage;

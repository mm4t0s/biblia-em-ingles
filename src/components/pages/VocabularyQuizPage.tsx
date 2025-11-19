const VocabularyQuizPage = () => {
  const vocabulary = [
    { english: "LOVE", portuguese: "Amor" },
    { english: "FAITH", portuguese: "Fé" },
    { english: "PEACE", portuguese: "Paz" },
    { english: "LIGHT", portuguese: "Luz" },
    { english: "HOPE", portuguese: "Esperança" },
    { english: "GOD", portuguese: "Deus" },
    { english: "JESUS", portuguese: "Jesus" },
    { english: "PRAYER", portuguese: "Oração" },
    { english: "GRACE", portuguese: "Graça" },
    { english: "TRUTH", portuguese: "Verdade" },
  ];

  const quiz = [
    {
      question: "Qual palavra em inglês significa AMOR?",
      options: ["PEACE", "LOVE", "LIGHT"],
      answer: "LOVE"
    },
    {
      question: "Qual palavra em inglês significa PAZ?",
      options: ["HOPE", "FAITH", "PEACE"],
      answer: "PEACE"
    },
    {
      question: "Qual palavra em inglês significa LUZ?",
      options: ["LIGHT", "PRAYER", "GRACE"],
      answer: "LIGHT"
    },
    {
      question: "Qual palavra em inglês significa FÉ?",
      options: ["FAITH", "HOPE", "TRUTH"],
      answer: "FAITH"
    },
    {
      question: "Qual palavra em inglês significa ESPERANÇA?",
      options: ["LOVE", "HOPE", "GOD"],
      answer: "HOPE"
    },
    {
      question: "Qual palavra em inglês significa ORAÇÃO?",
      options: ["PRAYER", "PEACE", "GRACE"],
      answer: "PRAYER"
    },
    {
      question: "Qual palavra em inglês significa GRAÇA?",
      options: ["TRUTH", "GRACE", "LIGHT"],
      answer: "GRACE"
    },
  ];

  return (
    <div className="h-full flex flex-col justify-start space-y-6 px-4 overflow-y-auto">
      <h2 className="text-3xl font-bold text-primary mb-2">Palavras importantes em inglês e o que elas significam</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
        {vocabulary.map((word, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-heaven/15 to-light/15 p-4 rounded-lg border border-primary/20 text-center"
          >
            <p className="text-xl font-bold text-primary">{word.english}</p>
            <p className="text-base text-foreground">{word.portuguese}</p>
          </div>
        ))}
      </div>

      <div className="bg-muted/50 p-4 rounded-lg">
        <h3 className="text-xl font-bold text-foreground mb-4">✏️ Marque a resposta correta:</h3>
        <div className="space-y-4">
          {quiz.map((item, index) => (
            <div key={index} className="bg-card p-4 rounded-lg border border-border">
              <p className="font-semibold text-foreground mb-3">{item.question}</p>
              <div className="space-y-2 ml-4">
                {item.options.map((option, optIndex) => (
                  <div key={optIndex} className="flex items-center gap-3">
                    <div className="w-5 h-5 border-2 border-primary rounded-sm"></div>
                    <span className="text-foreground">{option}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VocabularyQuizPage;

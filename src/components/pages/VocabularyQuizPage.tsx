import { Sparkles, CheckCircle2 } from "lucide-react";

const VocabularyQuizPage = () => {
  const vocabulary = [
    { english: "LOVE", portuguese: "Amor", color: "bg-love/20 border-love" },
    { english: "FAITH", portuguese: "Fé", color: "bg-purple/20 border-purple" },
    { english: "PEACE", portuguese: "Paz", color: "bg-heaven/20 border-heaven" },
    { english: "LIGHT", portuguese: "Luz", color: "bg-light/20 border-light" },
    { english: "HOPE", portuguese: "Esperança", color: "bg-growth/20 border-growth" },
    { english: "GOD", portuguese: "Deus", color: "bg-orange/20 border-orange" },
    { english: "JESUS", portuguese: "Jesus", color: "bg-pink/20 border-pink" },
    { english: "PRAYER", portuguese: "Oração", color: "bg-teal/20 border-teal" },
    { english: "GRACE", portuguese: "Graça", color: "bg-accent/20 border-accent" },
    { english: "TRUTH", portuguese: "Verdade", color: "bg-secondary/20 border-secondary" },
  ];

  const quiz = [
    { question: "Qual palavra em inglês significa AMOR?", options: ["PEACE", "LOVE", "LIGHT"] },
    { question: "Qual palavra em inglês significa PAZ?", options: ["HOPE", "FAITH", "PEACE"] },
    { question: "Qual palavra em inglês significa LUZ?", options: ["LIGHT", "PRAYER", "GRACE"] },
    { question: "Qual palavra em inglês significa FÉ?", options: ["FAITH", "HOPE", "TRUTH"] },
    { question: "Qual palavra em inglês significa ESPERANÇA?", options: ["LOVE", "HOPE", "GOD"] },
    { question: "Qual palavra em inglês significa ORAÇÃO?", options: ["PRAYER", "PEACE", "GRACE"] },
    { question: "Qual palavra em inglês significa GRAÇA?", options: ["TRUTH", "GRACE", "LIGHT"] },
  ];

  return (
    <div className="h-full flex flex-col justify-start space-y-4 px-2 overflow-y-auto">
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-r from-heaven to-teal p-2 rounded-xl">
          <Sparkles className="h-6 w-6 text-primary-foreground" />
        </div>
        <h2 className="text-2xl font-black bg-gradient-to-r from-heaven to-teal text-transparent bg-clip-text">
          Palavras Bíblicas em Inglês
        </h2>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {vocabulary.map((word, index) => (
          <div
            key={index}
            className={`${word.color} border-2 p-2 rounded-xl text-center transform hover:scale-105 transition-all duration-300`}
          >
            <p className="text-sm font-black text-foreground">{word.english}</p>
            <p className="text-xs text-muted-foreground">{word.portuguese}</p>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-pink/10 via-card to-purple/10 p-3 rounded-2xl border-2 border-primary/20">
        <h3 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-growth" />
          ✏️ Marque a resposta correta:
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {quiz.map((item, index) => (
            <div key={index} className="bg-card p-3 rounded-xl border-2 border-border hover:border-primary/40 transition-all">
              <p className="font-bold text-sm text-foreground mb-2">{item.question}</p>
              <div className="space-y-1">
                {item.options.map((option, optIndex) => (
                  <div key={optIndex} className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-primary rounded-md flex-shrink-0 hover:bg-primary/20 transition-colors"></div>
                    <span className="text-xs text-foreground font-medium">{option}</span>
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
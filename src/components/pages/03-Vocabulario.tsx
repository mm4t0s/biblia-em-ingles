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
    { question: "AMOR?", options: ["PEACE", "LOVE", "LIGHT"] },
    { question: "PAZ?", options: ["HOPE", "FAITH", "PEACE"] },
    { question: "LUZ?", options: ["LIGHT", "PRAYER", "GRACE"] },
    { question: "FÉ?", options: ["FAITH", "HOPE", "TRUTH"] },
    { question: "ESPERANÇA?", options: ["LOVE", "HOPE", "GOD"] },
    { question: "ORAÇÃO?", options: ["PRAYER", "PEACE", "GRACE"] },
  ];

  return (
    <div className="h-full flex flex-col justify-start space-y-2 sm:space-y-4 px-1 sm:px-2 overflow-y-auto">
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <div className="bg-gradient-to-r from-heaven to-teal p-1.5 sm:p-2 rounded-lg sm:rounded-xl">
          <Sparkles className="h-4 w-4 sm:h-6 sm:w-6 text-primary-foreground" />
        </div>
        <h2 className="text-lg sm:text-2xl font-black bg-gradient-to-r from-heaven to-teal text-transparent bg-clip-text text-center">
          Palavras Bíblicas em Inglês
        </h2>
      </div>

      <div className="grid grid-cols-5 gap-1 sm:gap-2">
        {vocabulary.map((word, index) => (
          <div
            key={index}
            className={`${word.color} border p-1 sm:p-2 rounded-lg sm:rounded-xl text-center`}
          >
            <p className="text-[10px] sm:text-sm font-black text-foreground">{word.english}</p>
            <p className="text-[8px] sm:text-xs text-muted-foreground">{word.portuguese}</p>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-pink/10 via-card to-purple/10 p-2 sm:p-3 rounded-xl sm:rounded-2xl border-2 border-primary/20">
        <h3 className="text-sm sm:text-lg font-bold text-foreground mb-2 sm:mb-3 flex items-center justify-center gap-2">
          ✏️ Marque a resposta correta:
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 sm:gap-2">
          {quiz.map((item, index) => (
            <div
              key={index}
              className="bg-card p-2 sm:p-3 rounded-lg sm:rounded-xl border border-border"
            >
              <p className="font-bold text-[10px] sm:text-sm text-foreground mb-1 sm:mb-2 text-center">
                {item.question}
              </p>

              {/* ✅ bloco centralizado */}
              <div className="flex justify-center">
                {/* ✅ largura do conteúdo (w-fit) e itens alinhados à esquerda */}
                <div className="w-fit space-y-0.5 sm:space-y-1">
                  {item.options.map((option, optIndex) => (
                    <div
                      key={optIndex}
                      className="flex items-center gap-1 sm:gap-2 justify-start"
                    >
                      <div className="w-3 h-3 sm:w-4 sm:h-4 border-2 border-primary rounded-sm flex-shrink-0" />
                      <span className="text-[9px] sm:text-xs text-foreground font-medium">
                        {option}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VocabularyQuizPage;
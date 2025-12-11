import { PenLine, Lightbulb } from "lucide-react";

const CompleteSentencesPage = () => {
  const sentences = [
    { text: "Deus é _______.", options: ["LOVE", "PEACE", "HOPE"], color: "border-love" },
    { text: "Eu posso falar com Deus em _______ todos os dias.", options: ["PRAYER", "LIGHT", "GRACE"], color: "border-teal" },
    { text: "Jesus traz _______ para o meu coração.", options: ["PEACE", "TRUTH", "HOPE"], color: "border-heaven" },
    { text: "A Bíblia é cheia de _______ de Deus.", options: ["TRUTH", "LIGHT", "LOVE"], color: "border-secondary" },
    { text: "Jesus é a _______ do mundo.", options: ["LIGHT", "HOPE", "FAITH"], color: "border-light" },
    { text: "Mesmo quando tenho medo, tenho _______ em Deus.", options: ["FAITH", "PRAYER", "PEACE"], color: "border-purple" },
    { text: "Deus me dá _______ para enfrentar os dias difíceis.", options: ["HOPE", "GRACE", "LOVE"], color: "border-growth" },
    { text: "A _______ de Deus é maior do que meus erros.", options: ["GRACE", "PEACE", "TRUTH"], color: "border-accent" },
    { text: "Quando oro, sinto a _______ de Deus comigo.", options: ["PEACE", "LIGHT", "HOPE"], color: "border-heaven" },
    { text: "Vou confiar em _______ sempre.", options: ["GOD", "JESUS", "PRAYER"], color: "border-orange" },
  ];

  return (
    <div className="h-full flex flex-col justify-start space-y-3 px-2 overflow-y-auto">
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-r from-accent to-love p-2 rounded-xl">
          <PenLine className="h-6 w-6 text-primary-foreground" />
        </div>
        <h2 className="text-2xl font-black bg-gradient-to-r from-accent to-love text-transparent bg-clip-text">
          Complete com a Palavra Certa!
        </h2>
      </div>

      <div className="bg-gradient-to-r from-light/20 to-orange/10 p-3 rounded-xl border-2 border-light/40 flex items-start gap-2">
        <Lightbulb className="h-5 w-5 text-light flex-shrink-0 mt-0.5" />
        <p className="text-sm text-foreground">
          <strong>Instrução:</strong> Leia cada frase e escreva a palavra em inglês que completa o sentido! 🌟
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {sentences.map((sentence, index) => (
          <div key={index} className={`bg-card p-3 rounded-xl border-l-4 ${sentence.color} shadow-sm hover:shadow-md transition-all`}>
            <p className="text-sm text-foreground mb-2 font-medium">
              <span className="bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full mr-1">
                {index + 1}
              </span>
              {sentence.text}
            </p>
            <div className="flex flex-wrap gap-1">
              {sentence.options.map((option, optIndex) => (
                <span
                  key={optIndex}
                  className="bg-gradient-to-r from-heaven/20 to-primary/10 text-foreground px-2 py-1 rounded-lg text-xs font-bold border border-primary/30"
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
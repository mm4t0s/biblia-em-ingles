import { PenLine, Lightbulb } from "lucide-react";

const CompleteSentencesPage = () => {
  const sentences = [
    { text: "Deus é _______.", options: ["LOVE", "PEACE", "HOPE"], color: "border-love" },
    { text: "Eu posso falar com Deus em _______.", options: ["PRAYER", "LIGHT", "GRACE"], color: "border-teal" },
    { text: "Jesus traz _______ para o coração.", options: ["PEACE", "TRUTH", "HOPE"], color: "border-heaven" },
    { text: "A Bíblia é cheia de _______.", options: ["TRUTH", "LIGHT", "LOVE"], color: "border-secondary" },
    { text: "Jesus é a _______ do mundo.", options: ["LIGHT", "HOPE", "FAITH"], color: "border-light" },
    { text: "Tenho _______ em Deus.", options: ["FAITH", "PRAYER", "PEACE"], color: "border-purple" },
    { text: "Deus me dá _______.", options: ["HOPE", "GRACE", "LOVE"], color: "border-growth" },
    { text: "A _______ de Deus é maior.", options: ["GRACE", "PEACE", "TRUTH"], color: "border-accent" },
  ];

  return (
    <div className="h-full flex flex-col justify-start space-y-2 sm:space-y-3 px-1 sm:px-2 overflow-y-auto">
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <div className="bg-gradient-to-r from-accent to-love p-1.5 sm:p-2 rounded-lg sm:rounded-xl">
          <PenLine className="h-4 w-4 sm:h-6 sm:w-6 text-primary-foreground" />
        </div>
        <h2 className="text-lg sm:text-2xl font-black bg-gradient-to-r from-accent to-love text-transparent bg-clip-text text-center">
          Complete com a Palavra!
        </h2>
      </div>

      <div className="bg-gradient-to-r from-light/20 to-orange/10 p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-light/40 flex items-center justify-center gap-2">
        <Lightbulb className="h-4 w-4 sm:h-5 sm:w-5 text-light flex-shrink-0" />
        <p className="text-[10px] sm:text-sm text-foreground text-center">
          <strong>Escolha a palavra em inglês certa!</strong> 🌟
        </p>
      </div>

      <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
        {sentences.map((sentence, index) => (
          <div key={index} className={`bg-card p-2 sm:p-3 rounded-lg sm:rounded-xl border-l-4 ${sentence.color}`}>
            <p className="text-[10px] sm:text-sm text-foreground mb-1.5 sm:mb-2 font-medium">
              <span className="bg-primary text-primary-foreground text-[8px] sm:text-xs px-1.5 py-0.5 rounded-full mr-1">
                {index + 1}
              </span>
              {sentence.text}
            </p>
            <div className="flex flex-wrap gap-1 justify-center">
              {sentence.options.map((option, optIndex) => (
                <span
                  key={optIndex}
                  className="bg-gradient-to-r from-heaven/20 to-primary/10 text-foreground px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md sm:rounded-lg text-[8px] sm:text-xs font-bold border border-primary/30"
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
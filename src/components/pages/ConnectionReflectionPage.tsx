import { Link2, MessageCircleHeart } from "lucide-react";

const ConnectionReflectionPage = () => {
  const verses = [
    { text: "Deus cuida do meu coração.", emoji: "😌" },
    { text: "Jesus está comigo no escuro.", emoji: "💡" },
    { text: "Deus me ama todos os dias.", emoji: "💕" },
    { text: "Deus tem um plano bom.", emoji: "🌟" },
    { text: "Jesus me ajuda a não desistir.", emoji: "💪" }
  ];

  const words = [
    { word: "LOVE", color: "bg-love text-primary-foreground" },
    { word: "PEACE", color: "bg-heaven text-primary-foreground" },
    { word: "LIGHT", color: "bg-light text-foreground" },
    { word: "HOPE", color: "bg-growth text-primary-foreground" },
    { word: "FAITH", color: "bg-purple text-primary-foreground" }
  ];

  return (
    <div className="h-full flex flex-col justify-start space-y-2 sm:space-y-3 px-1 sm:px-2 overflow-y-auto">
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <div className="bg-gradient-to-r from-purple to-heaven p-1.5 sm:p-2 rounded-lg sm:rounded-xl">
          <Link2 className="h-4 w-4 sm:h-6 sm:w-6 text-primary-foreground" />
        </div>
        <h2 className="text-lg sm:text-xl font-black bg-gradient-to-r from-purple to-heaven text-transparent bg-clip-text text-center">
          🔗 Ligue a Palavra ao Versículo!
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        <div className="space-y-1 sm:space-y-2">
          <h3 className="text-[10px] sm:text-sm font-bold text-center text-foreground bg-pink/20 py-0.5 sm:py-1 rounded-lg">📖 Frases</h3>
          {verses.map((verse, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-heaven/10 to-pink/10 p-1.5 sm:p-2 rounded-lg sm:rounded-xl border-l-4 border-primary text-[9px] sm:text-sm"
            >
              <span className="mr-1">{verse.emoji}</span>
              <span className="text-foreground">{verse.text}</span>
            </div>
          ))}
        </div>

        <div className="space-y-1 sm:space-y-2">
          <h3 className="text-[10px] sm:text-sm font-bold text-center text-foreground bg-growth/20 py-0.5 sm:py-1 rounded-lg">🌟 Inglês</h3>
          {words.map((item, index) => (
            <div
              key={index}
              className={`${item.color} p-1.5 sm:p-2 rounded-lg sm:rounded-xl text-center font-black text-sm sm:text-lg shadow-md`}
            >
              {item.word}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-love/15 via-card to-purple/15 p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-accent/30 space-y-2 sm:space-y-3">
        <h3 className="text-xs sm:text-base font-bold text-foreground flex items-center justify-center gap-2">
          <MessageCircleHeart className="h-4 w-4 sm:h-5 sm:w-5 text-accent" />
          💭 Perguntas para reflexão:
        </h3>
        
        <div className="space-y-2">
          <div className="bg-card p-2 sm:p-3 rounded-lg sm:rounded-xl border border-border">
            <p className="font-bold text-[10px] sm:text-sm text-foreground mb-1 sm:mb-2 text-center">
              1. Qual palavra mais fala com você hoje?
            </p>
            <div className="border-b-2 border-dashed border-primary/30 h-6 sm:h-10"></div>
          </div>

          <div className="bg-card p-2 sm:p-3 rounded-lg sm:rounded-xl border border-border">
            <p className="font-bold text-[10px] sm:text-sm text-foreground mb-1 sm:mb-2 text-center">
              2. Escreva uma oração usando uma palavra:
            </p>
            <div className="space-y-1">
              <div className="border-b-2 border-dashed border-primary/30 h-5 sm:h-8"></div>
              <div className="border-b-2 border-dashed border-primary/30 h-5 sm:h-8"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConnectionReflectionPage;
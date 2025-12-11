import { Link2, MessageCircleHeart } from "lucide-react";

const ConnectionReflectionPage = () => {
  const verses = [
    { text: "Deus cuida do meu coração e me acalma.", emoji: "😌" },
    { text: "Mesmo no escuro, Jesus está comigo.", emoji: "💡" },
    { text: "Deus me ama todos os dias.", emoji: "💕" },
    { text: "Posso confiar que Deus tem um plano bom para mim.", emoji: "🌟" },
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
    <div className="h-full flex flex-col justify-start space-y-3 px-2 overflow-y-auto">
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-r from-purple to-heaven p-2 rounded-xl">
          <Link2 className="h-6 w-6 text-primary-foreground" />
        </div>
        <h2 className="text-xl font-black bg-gradient-to-r from-purple to-heaven text-transparent bg-clip-text">
          🔗 Ligue a Palavra ao Versículo!
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-center text-foreground bg-pink/20 py-1 rounded-lg">📖 Frases bíblicas</h3>
          {verses.map((verse, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-heaven/10 to-pink/10 p-2 rounded-xl border-l-4 border-primary text-sm"
            >
              <span className="mr-1">{verse.emoji}</span>
              <span className="text-foreground">{verse.text}</span>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-bold text-center text-foreground bg-growth/20 py-1 rounded-lg">🌟 Palavras em inglês</h3>
          {words.map((item, index) => (
            <div
              key={index}
              className={`${item.color} p-2 rounded-xl text-center font-black text-lg shadow-md hover:scale-105 transition-transform`}
            >
              {item.word}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-love/15 via-card to-purple/15 p-3 rounded-xl border-2 border-accent/30 space-y-3">
        <h3 className="text-base font-bold text-foreground flex items-center gap-2">
          <MessageCircleHeart className="h-5 w-5 text-accent" />
          💭 Perguntas para reflexão:
        </h3>
        
        <div className="space-y-2">
          <div className="bg-card p-3 rounded-xl border border-border">
            <p className="font-bold text-sm text-foreground mb-2">
              1. Qual dessas palavras em inglês mais fala com você hoje? Por quê?
            </p>
            <div className="border-b-2 border-dashed border-primary/30 h-10"></div>
          </div>

          <div className="bg-card p-3 rounded-xl border border-border">
            <p className="font-bold text-sm text-foreground mb-2">
              2. Escreva uma pequena oração usando uma das palavras (LOVE, PEACE, LIGHT, HOPE, FAITH):
            </p>
            <div className="space-y-1">
              <div className="border-b-2 border-dashed border-primary/30 h-8"></div>
              <div className="border-b-2 border-dashed border-primary/30 h-8"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConnectionReflectionPage;
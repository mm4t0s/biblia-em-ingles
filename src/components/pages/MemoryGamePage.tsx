import { Puzzle, Scissors, Lightbulb } from "lucide-react";

const MemoryGamePage = () => {
  const cards = [
    { english: "LOVE", portuguese: "Amor", color: "bg-love/20 border-love" },
    { english: "PEACE", portuguese: "Paz", color: "bg-heaven/20 border-heaven" },
    { english: "LIGHT", portuguese: "Luz", color: "bg-light/20 border-light" },
    { english: "HOPE", portuguese: "Esperança", color: "bg-growth/20 border-growth" },
    { english: "FAITH", portuguese: "Fé", color: "bg-purple/20 border-purple" },
    { english: "GRACE", portuguese: "Graça", color: "bg-pink/20 border-pink" },
    { english: "PRAYER", portuguese: "Oração", color: "bg-teal/20 border-teal" },
    { english: "JOY", portuguese: "Alegria", color: "bg-orange/20 border-orange" },
  ];

  return (
    <div className="h-full flex flex-col justify-start space-y-3 px-2 overflow-y-auto">
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-r from-pink to-love p-2 rounded-xl">
          <Puzzle className="h-6 w-6 text-primary-foreground" />
        </div>
        <h2 className="text-2xl font-black bg-gradient-to-r from-pink to-love text-transparent bg-clip-text">
          🎮 Jogo da Memória!
        </h2>
      </div>

      <div className="bg-gradient-to-r from-love/10 to-pink/10 p-2 rounded-xl flex items-center gap-2">
        <Scissors className="h-5 w-5 text-love" />
        <p className="text-xs text-foreground">
          <strong>Recorte os cartões e jogue!</strong> Encontre os pares: palavra em inglês + tradução em português!
        </p>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {cards.map((card, index) => (
          <div key={`en-${index}`} className={`${card.color} border-2 border-dashed p-3 rounded-xl text-center aspect-square flex flex-col items-center justify-center`}>
            <p className="text-lg font-black text-foreground">🇺🇸</p>
            <p className="text-sm font-black text-foreground">{card.english}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-4 gap-2">
        {cards.map((card, index) => (
          <div key={`pt-${index}`} className={`${card.color} border-2 border-dashed p-3 rounded-xl text-center aspect-square flex flex-col items-center justify-center`}>
            <p className="text-lg font-black text-foreground">🇧🇷</p>
            <p className="text-sm font-black text-foreground">{card.portuguese}</p>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-growth/20 to-teal/10 p-2 rounded-xl border-l-4 border-growth flex items-start gap-2">
        <Lightbulb className="h-4 w-4 text-growth flex-shrink-0 mt-0.5" />
        <p className="text-[10px] text-foreground">
          <strong>Como jogar:</strong> Recorte todos os cartões. Misture e coloque virados para baixo. 
          Vire 2 cartões por vez. Se forem pares (inglês + português), você ganhou! Se não, vire de volta.
        </p>
      </div>
    </div>
  );
};

export default MemoryGamePage;
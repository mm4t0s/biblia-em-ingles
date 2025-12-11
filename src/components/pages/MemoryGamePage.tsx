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
    <div className="h-full flex flex-col justify-start space-y-2 sm:space-y-3 px-1 sm:px-2 overflow-y-auto">
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <div className="bg-gradient-to-r from-pink to-love p-1.5 sm:p-2 rounded-lg sm:rounded-xl">
          <Puzzle className="h-4 w-4 sm:h-6 sm:w-6 text-primary-foreground" />
        </div>
        <h2 className="text-lg sm:text-2xl font-black bg-gradient-to-r from-pink to-love text-transparent bg-clip-text text-center">
          🎮 Jogo da Memória!
        </h2>
      </div>

      <div className="bg-gradient-to-r from-love/10 to-pink/10 p-1.5 sm:p-2 rounded-lg sm:rounded-xl flex items-center justify-center gap-1 sm:gap-2">
        <Scissors className="h-4 w-4 sm:h-5 sm:w-5 text-love" />
        <p className="text-[9px] sm:text-xs text-foreground text-center">
          <strong>Recorte os cartões e jogue!</strong> Encontre os pares! 🎯
        </p>
      </div>

      <div className="grid grid-cols-4 gap-1 sm:gap-2">
        {cards.map((card, index) => (
          <div key={`en-${index}`} className={`${card.color} border-2 border-dashed p-1.5 sm:p-3 rounded-lg sm:rounded-xl text-center aspect-square flex flex-col items-center justify-center`}>
            <p className="text-base sm:text-lg font-black text-foreground">🇺🇸</p>
            <p className="text-[9px] sm:text-sm font-black text-foreground">{card.english}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-4 gap-1 sm:gap-2">
        {cards.map((card, index) => (
          <div key={`pt-${index}`} className={`${card.color} border-2 border-dashed p-1.5 sm:p-3 rounded-lg sm:rounded-xl text-center aspect-square flex flex-col items-center justify-center`}>
            <p className="text-base sm:text-lg font-black text-foreground">🇧🇷</p>
            <p className="text-[9px] sm:text-sm font-black text-foreground">{card.portuguese}</p>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-growth/20 to-teal/10 p-2 sm:p-2 rounded-lg sm:rounded-xl border-l-4 border-growth flex items-start gap-1 sm:gap-2">
        <Lightbulb className="h-3 w-3 sm:h-4 sm:w-4 text-growth flex-shrink-0 mt-0.5" />
        <p className="text-[8px] sm:text-[10px] text-foreground">
          <strong>Como jogar:</strong> Recorte os cartões. Misture e coloque virados para baixo. Vire 2 por vez. Se forem pares, você ganhou!
        </p>
      </div>
    </div>
  );
};

export default MemoryGamePage;
import { ArrowLeftRight, Sparkles } from "lucide-react";

const OppositesPage = () => {
  const opposites = [
    { english1: "LIGHT", english2: "DARK", color1: "bg-light", color2: "bg-purple" },
    { english1: "LOVE", english2: "HATE", color1: "bg-love", color2: "bg-muted" },
    { english1: "PEACE", english2: "WAR", color1: "bg-heaven", color2: "bg-orange" },
    { english1: "GOOD", english2: "BAD", color1: "bg-growth", color2: "bg-accent" },
    { english1: "HAPPY", english2: "SAD", color1: "bg-pink", color2: "bg-teal" },
  ];

  const matchWords = [
    { left: "LIGHT", right: "Guerra" },
    { left: "LOVE", right: "Triste" },
    { left: "PEACE", right: "Escuro" },
    { left: "GOOD", right: "Ódio" },
    { left: "HAPPY", right: "Mau" },
  ];

  return (
    <div className="h-full flex flex-col justify-start space-y-2 sm:space-y-3 px-1 sm:px-2 overflow-y-auto">
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <div className="bg-gradient-to-r from-heaven to-purple p-1.5 sm:p-2 rounded-lg sm:rounded-xl">
          <ArrowLeftRight className="h-4 w-4 sm:h-6 sm:w-6 text-primary-foreground" />
        </div>
        <h2 className="text-lg sm:text-2xl font-black bg-gradient-to-r from-heaven to-purple text-transparent bg-clip-text text-center">
          ↔️ Opostos em Inglês!
        </h2>
      </div>

      <div className="bg-gradient-to-r from-pink/10 via-card to-heaven/10 p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-primary/20">
        <p className="text-[10px] sm:text-sm text-foreground font-bold mb-2 flex items-center justify-center gap-1 sm:gap-2">
          <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-light" />
          Palavras opostas:
        </p>
        <div className="grid grid-cols-5 gap-1 sm:gap-2">
          {opposites.map((pair, index) => (
            <div key={index} className="text-center space-y-0.5 sm:space-y-1">
              <div className={`${pair.color1} text-primary-foreground p-1 sm:p-2 rounded-lg font-black text-[9px] sm:text-sm`}>
                {pair.english1}
              </div>
              <span className="text-sm sm:text-lg">↕️</span>
              <div className={`${pair.color2} text-primary-foreground p-1 sm:p-2 rounded-lg font-black text-[9px] sm:text-sm`}>
                {pair.english2}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-dashed border-primary/30 flex-1">
        <h3 className="text-[10px] sm:text-sm font-bold text-foreground mb-2 text-center">🔗 Ligue ao OPOSTO em português:</h3>
        <div className="grid grid-cols-2 gap-2 sm:gap-4">
          <div className="space-y-1 sm:space-y-2">
            {matchWords.map((item, index) => (
              <div key={index} className="bg-heaven/20 p-1.5 sm:p-2 rounded-lg text-center font-bold text-[10px] sm:text-sm text-foreground border-2 border-heaven/40">
                {item.left}
              </div>
            ))}
          </div>
          <div className="space-y-1 sm:space-y-2">
            {matchWords.map((item, index) => (
              <div key={index} className="bg-love/20 p-1.5 sm:p-2 rounded-lg text-center font-bold text-[10px] sm:text-sm text-foreground border-2 border-love/40">
                {item.right}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-growth/20 to-teal/10 p-2 sm:p-3 rounded-lg sm:rounded-xl border-l-4 border-growth">
        <p className="text-[9px] sm:text-xs text-foreground text-center">
          💡 <strong>Reflexão:</strong> Na Bíblia, Deus nos ensina a escolher sempre o BEM! ✨
        </p>
      </div>
    </div>
  );
};

export default OppositesPage;
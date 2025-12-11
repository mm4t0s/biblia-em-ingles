import { ArrowLeftRight, Sparkles } from "lucide-react";

const OppositesPage = () => {
  const opposites = [
    { english1: "LIGHT", portuguese1: "Luz", english2: "DARK", portuguese2: "Escuro", color1: "bg-light", color2: "bg-purple" },
    { english1: "LOVE", portuguese1: "Amor", english2: "HATE", portuguese2: "Ódio", color1: "bg-love", color2: "bg-muted" },
    { english1: "PEACE", portuguese1: "Paz", english2: "WAR", portuguese2: "Guerra", color1: "bg-heaven", color2: "bg-orange" },
    { english1: "GOOD", portuguese1: "Bom", english2: "BAD", portuguese2: "Mau", color1: "bg-growth", color2: "bg-accent" },
    { english1: "HAPPY", portuguese1: "Feliz", english2: "SAD", portuguese2: "Triste", color1: "bg-pink", color2: "bg-teal" },
  ];

  const matchWords = [
    { left: "LIGHT", right: "Guerra" },
    { left: "LOVE", right: "Triste" },
    { left: "PEACE", right: "Escuro" },
    { left: "GOOD", right: "Ódio" },
    { left: "HAPPY", right: "Mau" },
  ];

  return (
    <div className="h-full flex flex-col justify-start space-y-3 px-2 overflow-y-auto">
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-r from-heaven to-purple p-2 rounded-xl">
          <ArrowLeftRight className="h-6 w-6 text-primary-foreground" />
        </div>
        <h2 className="text-2xl font-black bg-gradient-to-r from-heaven to-purple text-transparent bg-clip-text">
          ↔️ Opostos em Inglês!
        </h2>
      </div>

      <div className="bg-gradient-to-r from-pink/10 via-card to-heaven/10 p-3 rounded-xl border-2 border-primary/20">
        <p className="text-sm text-foreground font-bold mb-2 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-light" />
          Aprenda palavras opostas em inglês:
        </p>
        <div className="grid grid-cols-5 gap-2">
          {opposites.map((pair, index) => (
            <div key={index} className="text-center space-y-1">
              <div className={`${pair.color1} text-primary-foreground p-2 rounded-lg font-black text-sm`}>
                {pair.english1}
                <p className="text-[10px] font-normal opacity-80">{pair.portuguese1}</p>
              </div>
              <span className="text-lg">↕️</span>
              <div className={`${pair.color2} text-primary-foreground p-2 rounded-lg font-black text-sm`}>
                {pair.english2}
                <p className="text-[10px] font-normal opacity-80">{pair.portuguese2}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card p-3 rounded-xl border-2 border-dashed border-primary/30">
        <h3 className="text-sm font-bold text-foreground mb-2">🔗 Ligue a palavra em inglês ao seu OPOSTO em português:</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            {matchWords.map((item, index) => (
              <div key={index} className="bg-heaven/20 p-2 rounded-lg text-center font-bold text-foreground border-2 border-heaven/40">
                {item.left}
              </div>
            ))}
          </div>
          <div className="space-y-2">
            {matchWords.map((item, index) => (
              <div key={index} className="bg-love/20 p-2 rounded-lg text-center font-bold text-foreground border-2 border-love/40">
                {item.right}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-growth/20 to-teal/10 p-3 rounded-xl border-l-4 border-growth">
        <p className="text-xs text-foreground">
          💡 <strong>Reflexão:</strong> Na Bíblia, Deus nos ensina a escolher sempre o BEM! Jesus é a LUZ que vence a escuridão! ✨
        </p>
      </div>
    </div>
  );
};

export default OppositesPage;
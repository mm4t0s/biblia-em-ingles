import { Pencil, Palette } from "lucide-react";

const DrawAndLabelPage = () => {
  const items = [
    { english: "HEART", portuguese: "Coração", emoji: "❤️", color: "border-love" },
    { english: "STAR", portuguese: "Estrela", emoji: "⭐", color: "border-light" },
    { english: "CROSS", portuguese: "Cruz", emoji: "✝️", color: "border-purple" },
    { english: "DOVE", portuguese: "Pomba", emoji: "🕊️", color: "border-heaven" },
    { english: "RAINBOW", portuguese: "Arco-íris", emoji: "🌈", color: "border-growth" },
    { english: "BIBLE", portuguese: "Bíblia", emoji: "📖", color: "border-orange" },
  ];

  return (
    <div className="h-full flex flex-col justify-start space-y-2 sm:space-y-3 px-1 sm:px-2 overflow-y-auto">
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <div className="bg-gradient-to-r from-growth to-teal p-1.5 sm:p-2 rounded-lg sm:rounded-xl">
          <Pencil className="h-4 w-4 sm:h-6 sm:w-6 text-primary-foreground" />
        </div>
        <h2 className="text-lg sm:text-2xl font-black bg-gradient-to-r from-growth to-teal text-transparent bg-clip-text text-center">
          🎨 Desenhe e Rotule!
        </h2>
      </div>

      <div className="bg-gradient-to-r from-pink/10 to-love/10 p-1.5 sm:p-2 rounded-lg sm:rounded-xl flex items-center justify-center gap-1 sm:gap-2">
        <Palette className="h-4 w-4 sm:h-5 sm:w-5 text-love" />
        <p className="text-[9px] sm:text-xs text-foreground text-center">
          <strong>Desenhe cada item e escreva o nome em INGLÊS!</strong>
        </p>
      </div>

      <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
        {items.map((item, index) => (
          <div key={index} className={`bg-card p-1.5 sm:p-2 rounded-lg sm:rounded-xl border-2 ${item.color}`}>
            <div className="flex items-center justify-between mb-0.5 sm:mb-1">
              <span className="text-base sm:text-lg">{item.emoji}</span>
              <span className="text-[7px] sm:text-[10px] text-muted-foreground">{item.portuguese}</span>
            </div>
            <div className="bg-muted/30 h-14 sm:h-20 rounded-lg border-2 border-dashed border-muted-foreground/30 flex items-center justify-center">
              <span className="text-[8px] sm:text-xs text-muted-foreground">Desenhe</span>
            </div>
            <div className="mt-1 border-b-2 border-dashed border-primary/40 h-4 sm:h-6 flex items-end justify-center">
              <span className="text-[7px] sm:text-[10px] text-muted-foreground opacity-50">{item.english}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-light/20 to-orange/10 p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-light/40 flex-1">
        <p className="text-[10px] sm:text-sm font-bold text-foreground mb-1.5 sm:mb-2 text-center">🌟 Desafio extra:</p>
        <p className="text-[9px] sm:text-xs text-foreground mb-1.5 sm:mb-2 text-center">Desenhe algo que representa o AMOR DE DEUS e escreva "GOD'S LOVE":</p>
        <div className="bg-card h-16 sm:h-24 rounded-lg border-2 border-dashed border-primary/30 flex items-center justify-center">
          <span className="text-[9px] sm:text-xs text-muted-foreground">[Seu desenho especial]</span>
        </div>
      </div>
    </div>
  );
};

export default DrawAndLabelPage;
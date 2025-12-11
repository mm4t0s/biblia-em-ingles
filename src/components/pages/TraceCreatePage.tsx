import { PenTool, Lightbulb, Sparkles } from "lucide-react";

const TraceCreatePage = () => {
  const words = [
    { word: "LOVE", color: "text-love border-love/30" },
    { word: "FAITH", color: "text-purple border-purple/30" },
    { word: "PEACE", color: "text-heaven border-heaven/30" },
    { word: "HOPE", color: "text-growth border-growth/30" },
    { word: "PRAYER", color: "text-teal border-teal/30" }
  ];

  return (
    <div className="h-full flex flex-col justify-start space-y-2 sm:space-y-3 px-1 sm:px-2 overflow-y-auto">
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <div className="bg-gradient-to-r from-teal to-growth p-1.5 sm:p-2 rounded-lg sm:rounded-xl">
          <PenTool className="h-4 w-4 sm:h-6 sm:w-6 text-primary-foreground" />
        </div>
        <h2 className="text-lg sm:text-2xl font-black bg-gradient-to-r from-teal to-growth text-transparent bg-clip-text text-center">
          ✏️ Escreva e Crie!
        </h2>
      </div>

      <div className="bg-gradient-to-r from-heaven/10 to-teal/10 p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-heaven/30">
        <h3 className="text-xs sm:text-base font-bold text-foreground mb-1.5 sm:mb-2 flex items-center justify-center gap-1 sm:gap-2">
          <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-heaven" />
          Parte 1: Trace (contorne e copie)
        </h3>
        
        <div className="grid grid-cols-5 gap-1 sm:gap-2">
          {words.map((item, index) => (
            <div key={index} className="space-y-1">
              <div className={`bg-card border-2 border-dashed ${item.color} p-1.5 sm:p-2 rounded-lg`}>
                <p className={`text-sm sm:text-xl font-black tracking-wider text-center opacity-30 ${item.color.split(' ')[0]}`}>
                  {item.word}
                </p>
              </div>
              <div className="bg-card border-2 border-muted p-1.5 sm:p-2 rounded-lg h-6 sm:h-8">
                <div className="border-b-2 border-dashed border-muted-foreground/20 h-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-light/15 via-pink/10 to-love/15 p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-accent/30 flex-1">
        <h3 className="text-xs sm:text-base font-bold text-foreground mb-1.5 sm:mb-2 flex items-center justify-center gap-1 sm:gap-2">
          <Lightbulb className="h-3 w-3 sm:h-4 sm:w-4 text-light" />
          Parte 2: Create (crie sua frase!)
        </h3>
        
        <p className="text-[10px] sm:text-sm text-foreground mb-2 text-center">
          Escolha uma palavra e crie uma frase! Pode misturar inglês e português! 🌟
        </p>

        <div className="bg-card p-1.5 sm:p-2 rounded-lg mb-2">
          <p className="text-[8px] sm:text-xs font-bold text-muted-foreground mb-1 text-center">Exemplos:</p>
          <div className="flex flex-wrap gap-1 justify-center text-[8px] sm:text-xs">
            <span className="bg-heaven/20 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">"Jesus gives me <strong>PEACE</strong>."</span>
            <span className="bg-love/20 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">"God's <strong>LOVE</strong> é para sempre."</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
          <div className="bg-card p-2 sm:p-3 rounded-lg sm:rounded-xl border border-border">
            <p className="font-bold text-[10px] sm:text-sm text-foreground mb-1 sm:mb-2 text-center">✍️ Minha frase:</p>
            <div className="space-y-1">
              <div className="border-b-2 border-dashed border-primary/30 h-5 sm:h-8"></div>
              <div className="border-b-2 border-dashed border-primary/30 h-5 sm:h-8"></div>
            </div>
          </div>

          <div className="bg-card p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-dashed border-accent/40">
            <p className="font-bold text-[10px] sm:text-sm text-foreground mb-1 text-center">🎨 Desenhe:</p>
            <div className="h-12 sm:h-16 flex items-center justify-center text-[8px] sm:text-xs text-muted-foreground">
              [Espaço para desenho]
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TraceCreatePage;
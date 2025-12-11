import { BookOpen, Star, Sparkles } from "lucide-react";

const StoryPage = () => {
  return (
    <div className="h-full flex flex-col justify-start space-y-2 sm:space-y-4 px-1 sm:px-2 overflow-y-auto">
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <div className="bg-gradient-to-r from-light to-orange p-1.5 sm:p-2 rounded-lg sm:rounded-xl">
          <BookOpen className="h-4 w-4 sm:h-6 sm:w-6 text-foreground" />
        </div>
        <h2 className="text-lg sm:text-2xl font-black bg-gradient-to-r from-light to-orange text-transparent bg-clip-text text-center">
          📖 Jesus é a Luz!
        </h2>
      </div>

      <div className="bg-gradient-to-r from-pink/15 via-purple/10 to-heaven/15 p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-primary/20">
        <p className="text-[10px] sm:text-sm text-foreground font-bold mb-1.5 sm:mb-2 flex items-center justify-center gap-1 sm:gap-2">
          <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-light" />
          Palavras que você vai usar:
        </p>
        <div className="flex flex-wrap gap-1 sm:gap-2 justify-center">
          <span className="bg-light text-foreground px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-black text-[10px] sm:text-sm border-2 border-light/50">LIGHT</span>
          <span className="bg-heaven text-primary-foreground px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-black text-[10px] sm:text-sm">PEACE</span>
          <span className="bg-love text-primary-foreground px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-black text-[10px] sm:text-sm">LOVE</span>
          <span className="bg-growth text-primary-foreground px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-black text-[10px] sm:text-sm">HOPE</span>
          <span className="bg-purple text-primary-foreground px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-black text-[10px] sm:text-sm">FAITH</span>
        </div>
      </div>

      <div className="bg-gradient-to-br from-light/10 via-card to-love/10 p-3 sm:p-4 rounded-xl sm:rounded-2xl border-2 border-dashed border-primary/30 relative flex-1">
        <Star className="absolute top-1 sm:top-2 right-1 sm:right-2 h-4 w-4 sm:h-5 sm:w-5 text-light animate-sparkle" />
        
        <div className="space-y-2 sm:space-y-4 text-xs sm:text-base text-foreground leading-relaxed">
          <p>
            ⭐ Quando Jesus nasceu, uma estrela apareceu no céu. Essa estrela era como 
            uma <span className="inline-block border-b-2 border-dashed border-light bg-light/10 px-1 sm:px-3 py-0.5 min-w-[50px] sm:min-w-[80px] text-center rounded font-bold text-[10px] sm:text-base">_______</span> (LIGHT) 
            que guiou os homens sábios.
          </p>

          <p>
            ✨ Jesus traz <span className="inline-block border-b-2 border-dashed border-heaven bg-heaven/10 px-1 sm:px-3 py-0.5 min-w-[50px] sm:min-w-[80px] text-center rounded font-bold text-[10px] sm:text-base">_______</span> (PEACE) 
            para o nosso coração.
          </p>

          <p>
            💜 A Bíblia nos ensina que Deus é <span className="inline-block border-b-2 border-dashed border-love bg-love/10 px-1 sm:px-3 py-0.5 min-w-[50px] sm:min-w-[80px] text-center rounded font-bold text-[10px] sm:text-base">_______</span> (LOVE). 
            Quando confiamos em Jesus, 
            encontramos <span className="inline-block border-b-2 border-dashed border-growth bg-growth/10 px-1 sm:px-3 py-0.5 min-w-[50px] sm:min-w-[80px] text-center rounded font-bold text-[10px] sm:text-base">_______</span> (HOPE).
          </p>

          <p>
            🌈 Nossa <span className="inline-block border-b-2 border-dashed border-purple bg-purple/10 px-1 sm:px-3 py-0.5 min-w-[50px] sm:min-w-[80px] text-center rounded font-bold text-[10px] sm:text-base">_______</span> (FAITH) 
            nos ajuda a acreditar que Deus está no controle! 
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-growth/20 to-teal/10 p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-growth/40">
        <p className="text-[10px] sm:text-sm text-foreground font-bold text-center">
          ✍️ Escreva nos espaços a palavra em inglês certa! 🤔
        </p>
      </div>
    </div>
  );
};

export default StoryPage;
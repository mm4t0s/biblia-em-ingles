import { BookOpen, Star, Sparkles } from "lucide-react";

const StoryPage = () => {
  return (
    <div className="h-full flex flex-col justify-start space-y-4 px-2 overflow-y-auto">
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-r from-light to-orange p-2 rounded-xl">
          <BookOpen className="h-6 w-6 text-foreground" />
        </div>
        <h2 className="text-2xl font-black bg-gradient-to-r from-light to-orange text-transparent bg-clip-text">
          📖 História: Jesus é a Luz!
        </h2>
      </div>

      <div className="bg-gradient-to-r from-pink/15 via-purple/10 to-heaven/15 p-3 rounded-xl border-2 border-primary/20">
        <p className="text-sm text-foreground font-bold mb-2 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-light" />
          Palavras que você vai usar:
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="bg-light text-foreground px-3 py-1 rounded-full font-black text-sm border-2 border-light/50">LIGHT</span>
          <span className="bg-heaven text-primary-foreground px-3 py-1 rounded-full font-black text-sm">PEACE</span>
          <span className="bg-love text-primary-foreground px-3 py-1 rounded-full font-black text-sm">LOVE</span>
          <span className="bg-growth text-primary-foreground px-3 py-1 rounded-full font-black text-sm">HOPE</span>
          <span className="bg-purple text-primary-foreground px-3 py-1 rounded-full font-black text-sm">FAITH</span>
        </div>
      </div>

      <div className="bg-gradient-to-br from-light/10 via-card to-love/10 p-4 rounded-2xl border-2 border-dashed border-primary/30 relative">
        <Star className="absolute top-2 right-2 h-5 w-5 text-light animate-sparkle" />
        <Star className="absolute bottom-2 left-2 h-4 w-4 text-love animate-pulse-slow" />
        
        <div className="space-y-4 text-base text-foreground leading-relaxed">
          <p>
            ⭐ Quando Jesus nasceu, uma grande estrela apareceu no céu. Essa estrela era como 
            uma <span className="inline-block border-b-2 border-dashed border-light bg-light/10 px-3 py-0.5 min-w-[80px] text-center rounded font-bold">_______</span> (LIGHT) 
            que guiou os homens sábios até o menino Jesus.
          </p>

          <p>
            ✨ Hoje, Jesus continua sendo a <span className="inline-block border-b-2 border-dashed border-light bg-light/10 px-3 py-0.5 min-w-[80px] text-center rounded font-bold">_______</span> (LIGHT) 
            do mundo. Quando estamos tristes ou com medo, Ele traz <span className="inline-block border-b-2 border-dashed border-heaven bg-heaven/10 px-3 py-0.5 min-w-[80px] text-center rounded font-bold">_______</span> (PEACE) 
            para o nosso coração.
          </p>

          <p>
            💜 A Bíblia nos ensina que Deus é <span className="inline-block border-b-2 border-dashed border-love bg-love/10 px-3 py-0.5 min-w-[80px] text-center rounded font-bold">_______</span> (LOVE). 
            Esse amor nunca acaba! Quando confiamos em Jesus, 
            encontramos <span className="inline-block border-b-2 border-dashed border-growth bg-growth/10 px-3 py-0.5 min-w-[80px] text-center rounded font-bold">_______</span> (HOPE) 
            para continuar caminhando.
          </p>

          <p>
            🌈 Nossa <span className="inline-block border-b-2 border-dashed border-purple bg-purple/10 px-3 py-0.5 min-w-[80px] text-center rounded font-bold">_______</span> (FAITH) 
            nos ajuda a acreditar que, mesmo quando não entendemos tudo, Deus está no controle! 
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-growth/20 to-teal/10 p-3 rounded-xl border-2 border-growth/40">
        <p className="text-sm text-foreground font-bold">
          ✍️ <strong>Sua vez:</strong> Escreva nos espaços a palavra em inglês certa. Pense bem no significado! 🤔
        </p>
      </div>
    </div>
  );
};

export default StoryPage;
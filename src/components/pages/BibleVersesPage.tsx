import { BookOpen, Star } from "lucide-react";

const BibleVersesPage = () => {
  const verses = [
    { english: "God is _______.", portuguese: "Deus é amor.", reference: "1 João 4:8", color: "border-love bg-love/10" },
    { english: "The Lord is my _______.", portuguese: "O Senhor é meu pastor.", reference: "Salmo 23:1", color: "border-growth bg-growth/10" },
    { english: "Jesus is the _______.", portuguese: "Jesus é a luz.", reference: "João 8:12", color: "border-light bg-light/10" },
    { english: "Be strong and have _______.", portuguese: "Seja forte e corajoso.", reference: "Josué 1:9", color: "border-orange bg-orange/10" },
    { english: "Christ gives me _______.", portuguese: "Cristo me fortalece.", reference: "Fp 4:13", color: "border-purple bg-purple/10" },
    { english: "The Lord gives _______.", portuguese: "O Senhor dá paz.", reference: "Sl 29:11", color: "border-heaven bg-heaven/10" },
  ];

  return (
    <div className="h-full flex flex-col justify-start space-y-2 sm:space-y-3 px-1 sm:px-2 overflow-y-auto">
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <div className="bg-gradient-to-r from-love to-orange p-1.5 sm:p-2 rounded-lg sm:rounded-xl">
          <BookOpen className="h-4 w-4 sm:h-6 sm:w-6 text-primary-foreground" />
        </div>
        <h2 className="text-lg sm:text-2xl font-black bg-gradient-to-r from-love to-orange text-transparent bg-clip-text text-center">
          📖 Versículos para Completar!
        </h2>
      </div>

      <div className="bg-gradient-to-r from-light/10 to-pink/10 p-1.5 sm:p-2 rounded-lg sm:rounded-xl flex items-center justify-center gap-1 sm:gap-2">
        <Star className="h-4 w-4 sm:h-5 sm:w-5 text-light" />
        <p className="text-[9px] sm:text-xs text-foreground text-center">
          <strong>Complete em inglês!</strong> Use: LOVE, SHEPHERD, LIGHT, COURAGE, STRENGTH, PEACE
        </p>
      </div>

      <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
        {verses.map((verse, index) => (
          <div key={index} className={`${verse.color} border-2 p-2 sm:p-3 rounded-lg sm:rounded-xl`}>
            <p className="text-[8px] sm:text-xs text-muted-foreground mb-0.5 sm:mb-1 text-center">{verse.reference}</p>
            <p className="text-[10px] sm:text-sm font-bold text-foreground mb-1 sm:mb-2 text-center">
              🇺🇸 {verse.english}
            </p>
            <p className="text-[8px] sm:text-xs text-muted-foreground italic text-center">
              🇧🇷 {verse.portuguese}
            </p>
            <div className="mt-1.5 sm:mt-2 border-b-2 border-dashed border-foreground/30 h-4 sm:h-6"></div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-purple/20 to-primary/10 p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-primary/30">
        <p className="text-[9px] sm:text-xs text-foreground font-bold text-center">
          ✍️ Escolha seu favorito e escreva completo em inglês:
        </p>
        <div className="mt-1.5 sm:mt-2 space-y-1 sm:space-y-2">
          <div className="border-b-2 border-dashed border-primary/40 h-5 sm:h-8"></div>
          <div className="border-b-2 border-dashed border-primary/40 h-5 sm:h-8"></div>
        </div>
      </div>
    </div>
  );
};

export default BibleVersesPage;
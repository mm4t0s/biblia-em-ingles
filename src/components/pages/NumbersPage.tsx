import { Hash, Star, Sparkles } from "lucide-react";

const NumbersPage = () => {
  const numbers = [
    { english: "ONE", num: "1", bible: "1 só Deus", color: "bg-love/20" },
    { english: "TWO", num: "2", bible: "2 mandamentos", color: "bg-orange/20" },
    { english: "THREE", num: "3", bible: "3 dias ressurreição", color: "bg-light/20" },
    { english: "FOUR", num: "4", bible: "4 evangelhos", color: "bg-growth/20" },
    { english: "FIVE", num: "5", bible: "5 pães", color: "bg-teal/20" },
    { english: "SIX", num: "6", bible: "6 dias criação", color: "bg-heaven/20" },
    { english: "SEVEN", num: "7", bible: "7 é perfeição", color: "bg-purple/20" },
    { english: "TEN", num: "10", bible: "10 mandamentos", color: "bg-pink/20" },
    { english: "TWELVE", num: "12", bible: "12 discípulos", color: "bg-accent/20" },
    { english: "FORTY", num: "40", bible: "40 dias deserto", color: "bg-secondary/20" },
  ];

  return (
    <div className="h-full flex flex-col justify-start space-y-2 sm:space-y-3 px-1 sm:px-2 overflow-y-auto">
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <div className="bg-gradient-to-r from-purple to-pink p-1.5 sm:p-2 rounded-lg sm:rounded-xl">
          <Hash className="h-4 w-4 sm:h-6 sm:w-6 text-primary-foreground" />
        </div>
        <h2 className="text-lg sm:text-2xl font-black bg-gradient-to-r from-purple to-pink text-transparent bg-clip-text text-center">
          🔢 Números Bíblicos!
        </h2>
      </div>

      <div className="bg-gradient-to-r from-purple/10 to-pink/10 p-1.5 sm:p-2 rounded-lg sm:rounded-xl flex items-center justify-center gap-1 sm:gap-2">
        <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-purple" />
        <p className="text-[9px] sm:text-xs text-foreground text-center">
          <strong>Números em inglês com curiosidades da Bíblia!</strong>
        </p>
      </div>

      <div className="grid grid-cols-5 gap-1">
        {numbers.map((num, index) => (
          <div key={index} className={`${num.color} border border-primary/20 p-1 sm:p-2 rounded-lg sm:rounded-xl text-center`}>
            <p className="text-lg sm:text-2xl font-black text-primary">{num.num}</p>
            <p className="text-[8px] sm:text-xs font-black text-foreground">{num.english}</p>
            <p className="text-[6px] sm:text-[7px] text-muted-foreground italic">{num.bible}</p>
          </div>
        ))}
      </div>

      <div className="bg-card p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-dashed border-primary/30 flex-1">
        <h3 className="text-[10px] sm:text-sm font-bold text-foreground mb-1.5 sm:mb-2 flex items-center justify-center gap-1 sm:gap-2">
          <Star className="h-3 w-3 sm:h-4 sm:w-4 text-light" />
          Escreva o número em inglês:
        </h3>
        <div className="grid grid-cols-2 gap-1.5 sm:gap-2 text-[10px] sm:text-xs">
          <div className="flex items-center gap-1 sm:gap-2 justify-center">
            <span className="w-5 h-5 sm:w-6 sm:h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-[10px] sm:text-xs">7</span>
            <div className="border-b-2 border-dashed border-primary/40 flex-1 h-4 sm:h-5"></div>
          </div>
          <div className="flex items-center gap-1 sm:gap-2 justify-center">
            <span className="w-5 h-5 sm:w-6 sm:h-6 bg-love text-primary-foreground rounded-full flex items-center justify-center font-bold text-[10px] sm:text-xs">12</span>
            <div className="border-b-2 border-dashed border-primary/40 flex-1 h-4 sm:h-5"></div>
          </div>
          <div className="flex items-center gap-1 sm:gap-2 justify-center">
            <span className="w-5 h-5 sm:w-6 sm:h-6 bg-growth text-primary-foreground rounded-full flex items-center justify-center font-bold text-[10px] sm:text-xs">3</span>
            <div className="border-b-2 border-dashed border-primary/40 flex-1 h-4 sm:h-5"></div>
          </div>
          <div className="flex items-center gap-1 sm:gap-2 justify-center">
            <span className="w-5 h-5 sm:w-6 sm:h-6 bg-heaven text-primary-foreground rounded-full flex items-center justify-center font-bold text-[10px] sm:text-xs">10</span>
            <div className="border-b-2 border-dashed border-primary/40 flex-1 h-4 sm:h-5"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NumbersPage;
import { Hash, Star, Sparkles } from "lucide-react";

const NumbersPage = () => {
  const numbers = [
    { english: "ONE", num: "1", portuguese: "Um", color: "bg-love/20", bible: "1 só Deus" },
    { english: "TWO", num: "2", portuguese: "Dois", color: "bg-orange/20", bible: "2 mandamentos principais" },
    { english: "THREE", num: "3", portuguese: "Três", color: "bg-light/20", bible: "3 dias ressurreição" },
    { english: "FOUR", num: "4", portuguese: "Quatro", color: "bg-growth/20", bible: "4 evangelhos" },
    { english: "FIVE", num: "5", portuguese: "Cinco", color: "bg-teal/20", bible: "5 pães multiplicados" },
    { english: "SIX", num: "6", portuguese: "Seis", color: "bg-heaven/20", bible: "6 dias de criação" },
    { english: "SEVEN", num: "7", portuguese: "Sete", color: "bg-purple/20", bible: "7 é perfeição" },
    { english: "TEN", num: "10", portuguese: "Dez", color: "bg-pink/20", bible: "10 mandamentos" },
    { english: "TWELVE", num: "12", portuguese: "Doze", color: "bg-accent/20", bible: "12 discípulos" },
    { english: "FORTY", num: "40", portuguese: "Quarenta", color: "bg-secondary/20", bible: "40 dias no deserto" },
  ];

  return (
    <div className="h-full flex flex-col justify-start space-y-3 px-2 overflow-y-auto">
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-r from-purple to-pink p-2 rounded-xl">
          <Hash className="h-6 w-6 text-primary-foreground" />
        </div>
        <h2 className="text-2xl font-black bg-gradient-to-r from-purple to-pink text-transparent bg-clip-text">
          🔢 Números Bíblicos!
        </h2>
      </div>

      <div className="bg-gradient-to-r from-purple/10 to-pink/10 p-2 rounded-xl flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-purple" />
        <p className="text-xs text-foreground">
          <strong>Aprenda os números em inglês com curiosidades da Bíblia!</strong>
        </p>
      </div>

      <div className="grid grid-cols-5 gap-1">
        {numbers.map((num, index) => (
          <div key={index} className={`${num.color} border border-primary/20 p-2 rounded-xl text-center`}>
            <p className="text-2xl font-black text-primary">{num.num}</p>
            <p className="text-xs font-black text-foreground">{num.english}</p>
            <p className="text-[8px] text-muted-foreground">{num.portuguese}</p>
            <p className="text-[7px] text-muted-foreground italic mt-1">{num.bible}</p>
          </div>
        ))}
      </div>

      <div className="bg-card p-3 rounded-xl border-2 border-dashed border-primary/30">
        <h3 className="text-sm font-bold text-foreground mb-2 flex items-center gap-2">
          <Star className="h-4 w-4 text-light" />
          Escreva o número em inglês:
        </h3>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">7</span>
            <div className="border-b-2 border-dashed border-primary/40 flex-1 h-5"></div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 bg-love text-primary-foreground rounded-full flex items-center justify-center font-bold">12</span>
            <div className="border-b-2 border-dashed border-primary/40 flex-1 h-5"></div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 bg-growth text-primary-foreground rounded-full flex items-center justify-center font-bold">3</span>
            <div className="border-b-2 border-dashed border-primary/40 flex-1 h-5"></div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 bg-heaven text-primary-foreground rounded-full flex items-center justify-center font-bold">10</span>
            <div className="border-b-2 border-dashed border-primary/40 flex-1 h-5"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NumbersPage;
import { Trophy, Calendar, Heart, Sparkles } from "lucide-react";

const FamilyChallengePage = () => {
  const days = [1, 2, 3, 4, 5, 6, 7];
  const colors = ['bg-love/10 border-love', 'bg-orange/10 border-orange', 'bg-light/10 border-light', 'bg-growth/10 border-growth', 'bg-heaven/10 border-heaven', 'bg-purple/10 border-purple', 'bg-pink/10 border-pink'];

  return (
    <div className="h-full flex flex-col justify-start space-y-2 sm:space-y-3 px-1 sm:px-2 overflow-y-auto">
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <div className="bg-gradient-to-r from-love to-accent p-1.5 sm:p-2 rounded-lg sm:rounded-xl">
          <Trophy className="h-4 w-4 sm:h-6 sm:w-6 text-primary-foreground" />
        </div>
        <h2 className="text-lg sm:text-xl font-black bg-gradient-to-r from-love to-accent text-transparent bg-clip-text text-center">
          🏆 Desafio em Família - 7 Dias!
        </h2>
      </div>

      <div className="bg-gradient-to-br from-pink/10 via-card to-heaven/10 p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-primary/20">
        <h3 className="text-[10px] sm:text-sm font-bold text-foreground mb-1.5 sm:mb-2 flex items-center justify-center gap-1 sm:gap-2">
          <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-light" />
          Como funciona:
        </h3>
        
        <div className="grid grid-cols-4 gap-1 sm:gap-2">
          {[
            { num: 1, text: "Escolha 1 palavra", icon: "📝", color: "bg-love" },
            { num: 2, text: "Leia em inglês", icon: "📖", color: "bg-heaven" },
            { num: 3, text: "Procure versículo", icon: "✨", color: "bg-growth" },
            { num: 4, text: "Ore em família", icon: "🙏", color: "bg-purple" },
          ].map((step) => (
            <div key={step.num} className="text-center">
              <div className={`${step.color} text-primary-foreground w-5 h-5 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-black text-[10px] sm:text-sm mx-auto mb-0.5 sm:mb-1`}>
                {step.num}
              </div>
              <p className="text-[8px] sm:text-xs text-foreground">{step.icon}</p>
              <p className="text-[7px] sm:text-[10px] text-muted-foreground">{step.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-dashed border-primary/30 flex-1">
        <h3 className="text-[10px] sm:text-sm font-bold text-foreground mb-1.5 sm:mb-2 flex items-center justify-center gap-1 sm:gap-2">
          <Calendar className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
          📝 Tabela dos 7 dias:
        </h3>

        <div className="grid grid-cols-7 gap-0.5 sm:gap-1">
          {days.map((day, index) => (
            <div key={day} className={`${colors[index]} border p-1 sm:p-2 rounded-lg sm:rounded-xl text-center`}>
              <div className="bg-primary text-primary-foreground w-4 h-4 sm:w-6 sm:h-6 rounded-full flex items-center justify-center font-black text-[8px] sm:text-xs mx-auto mb-0.5 sm:mb-1">
                {day}
              </div>
              <div className="space-y-0.5 sm:space-y-1">
                <div>
                  <p className="text-[6px] sm:text-[8px] text-muted-foreground">Palavra:</p>
                  <div className="border-b border-dashed border-foreground/30 h-2 sm:h-3"></div>
                </div>
                <div>
                  <p className="text-[6px] sm:text-[8px] text-muted-foreground">Versículo:</p>
                  <div className="border-b border-dashed border-foreground/30 h-2 sm:h-3"></div>
                </div>
                <div>
                  <p className="text-[6px] sm:text-[8px] text-muted-foreground">Agradeço:</p>
                  <div className="border-b border-dashed border-foreground/30 h-2 sm:h-3"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-love/20 via-pink/20 to-accent/20 p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-love/40 flex items-center justify-center gap-1 sm:gap-2">
        <Heart className="h-4 w-4 sm:h-5 sm:w-5 text-love flex-shrink-0 animate-pulse" />
        <p className="text-[9px] sm:text-xs font-bold text-foreground text-center">
          ✨ Crie memórias especiais e fortaleça a fé em família! 💜
        </p>
      </div>
    </div>
  );
};

export default FamilyChallengePage;
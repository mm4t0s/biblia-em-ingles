import { Calendar, Sparkles, Heart } from "lucide-react";

const DaysOfWeekPage = () => {
  const days = [
    { english: "SUNDAY", portuguese: "Dom", color: "bg-love/20 border-love", emoji: "🌟" },
    { english: "MONDAY", portuguese: "Seg", color: "bg-orange/20 border-orange", emoji: "🌅" },
    { english: "TUESDAY", portuguese: "Ter", color: "bg-light/20 border-light", emoji: "💪" },
    { english: "WEDNESDAY", portuguese: "Qua", color: "bg-growth/20 border-growth", emoji: "🌿" },
    { english: "THURSDAY", portuguese: "Qui", color: "bg-teal/20 border-teal", emoji: "🙏" },
    { english: "FRIDAY", portuguese: "Sex", color: "bg-purple/20 border-purple", emoji: "✨" },
    { english: "SATURDAY", portuguese: "Sáb", color: "bg-heaven/20 border-heaven", emoji: "😊" },
  ];

  return (
    <div className="h-full flex flex-col justify-start space-y-2 sm:space-y-3 px-1 sm:px-2 overflow-y-auto">
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <div className="bg-gradient-to-r from-teal to-heaven p-1.5 sm:p-2 rounded-lg sm:rounded-xl">
          <Calendar className="h-4 w-4 sm:h-6 sm:w-6 text-primary-foreground" />
        </div>
        <h2 className="text-lg sm:text-2xl font-black bg-gradient-to-r from-teal to-heaven text-transparent bg-clip-text text-center">
          📅 Dias da Semana!
        </h2>
      </div>

      <div className="bg-gradient-to-r from-heaven/10 to-teal/10 p-1.5 sm:p-2 rounded-lg sm:rounded-xl flex items-center justify-center gap-1 sm:gap-2">
        <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-heaven" />
        <p className="text-[9px] sm:text-xs text-foreground text-center">
          <strong>Aprenda os dias da semana e ore todos os dias!</strong>
        </p>
      </div>

      <div className="grid grid-cols-7 gap-0.5 sm:gap-1">
        {days.map((day, index) => (
          <div key={index} className={`${day.color} border p-1 sm:p-2 rounded-lg sm:rounded-xl text-center`}>
            <span className="text-base sm:text-xl">{day.emoji}</span>
            <p className="text-[7px] sm:text-[10px] font-black text-foreground leading-tight">{day.english}</p>
            <p className="text-[6px] sm:text-[8px] text-muted-foreground">{day.portuguese}</p>
          </div>
        ))}
      </div>

      <div className="bg-card p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-dashed border-primary/30 flex-1">
        <h3 className="text-[10px] sm:text-sm font-bold text-foreground mb-1.5 sm:mb-2 flex items-center justify-center gap-1 sm:gap-2">
          <Heart className="h-3 w-3 sm:h-4 sm:w-4 text-love" />
          Complete com o dia em inglês:
        </h3>
        <div className="space-y-1.5 sm:space-y-2 text-[9px] sm:text-xs">
          <div className="flex items-center gap-1 sm:gap-2 justify-center">
            <span>1. Hoje é domingo. Today is</span>
            <div className="border-b-2 border-dashed border-primary/40 flex-1 h-4 sm:h-5 max-w-[80px] sm:max-w-[120px]"></div>
          </div>
          <div className="flex items-center gap-1 sm:gap-2 justify-center">
            <span>2. Amanhã é sexta. Tomorrow is</span>
            <div className="border-b-2 border-dashed border-primary/40 flex-1 h-4 sm:h-5 max-w-[80px] sm:max-w-[120px]"></div>
          </div>
          <div className="flex items-center gap-1 sm:gap-2 justify-center">
            <span>3. Dia de descanso é sábado. Rest day is</span>
            <div className="border-b-2 border-dashed border-primary/40 flex-1 h-4 sm:h-5 max-w-[80px] sm:max-w-[120px]"></div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-love/20 to-pink/10 p-1.5 sm:p-2 rounded-lg sm:rounded-xl">
        <p className="text-[8px] sm:text-xs text-foreground text-center font-bold">
          🙏 "Este é o dia que o Senhor fez!" - Salmo 118:24
        </p>
      </div>
    </div>
  );
};

export default DaysOfWeekPage;
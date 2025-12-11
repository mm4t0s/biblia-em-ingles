import { Calendar, Sparkles, Heart } from "lucide-react";

const DaysOfWeekPage = () => {
  const days = [
    { english: "SUNDAY", portuguese: "Domingo", color: "bg-love/20 border-love", emoji: "🌟", prayer: "dia de adorar a Deus" },
    { english: "MONDAY", portuguese: "Segunda", color: "bg-orange/20 border-orange", emoji: "🌅", prayer: "dia de começar com fé" },
    { english: "TUESDAY", portuguese: "Terça", color: "bg-light/20 border-light", emoji: "💪", prayer: "dia de ter coragem" },
    { english: "WEDNESDAY", portuguese: "Quarta", color: "bg-growth/20 border-growth", emoji: "🌿", prayer: "dia de crescer na Palavra" },
    { english: "THURSDAY", portuguese: "Quinta", color: "bg-teal/20 border-teal", emoji: "🙏", prayer: "dia de agradecer" },
    { english: "FRIDAY", portuguese: "Sexta", color: "bg-purple/20 border-purple", emoji: "✨", prayer: "dia de espalhar amor" },
    { english: "SATURDAY", portuguese: "Sábado", color: "bg-heaven/20 border-heaven", emoji: "😊", prayer: "dia de descansar em Deus" },
  ];

  return (
    <div className="h-full flex flex-col justify-start space-y-3 px-2 overflow-y-auto">
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-r from-teal to-heaven p-2 rounded-xl">
          <Calendar className="h-6 w-6 text-primary-foreground" />
        </div>
        <h2 className="text-2xl font-black bg-gradient-to-r from-teal to-heaven text-transparent bg-clip-text">
          📅 Dias da Semana em Inglês!
        </h2>
      </div>

      <div className="bg-gradient-to-r from-heaven/10 to-teal/10 p-2 rounded-xl flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-heaven" />
        <p className="text-xs text-foreground">
          <strong>Aprenda os dias da semana e ore todos os dias!</strong>
        </p>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => (
          <div key={index} className={`${day.color} border-2 p-2 rounded-xl text-center`}>
            <span className="text-xl">{day.emoji}</span>
            <p className="text-[10px] font-black text-foreground leading-tight">{day.english}</p>
            <p className="text-[8px] text-muted-foreground">{day.portuguese}</p>
            <p className="text-[7px] text-muted-foreground italic mt-1">{day.prayer}</p>
          </div>
        ))}
      </div>

      <div className="bg-card p-3 rounded-xl border-2 border-dashed border-primary/30">
        <h3 className="text-sm font-bold text-foreground mb-2 flex items-center gap-2">
          <Heart className="h-4 w-4 text-love" />
          Complete com o dia da semana em inglês:
        </h3>
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2">
            <span>1. Hoje é domingo. Today is</span>
            <div className="border-b-2 border-dashed border-primary/40 flex-1 h-5"></div>
          </div>
          <div className="flex items-center gap-2">
            <span>2. Amanhã é sexta. Tomorrow is</span>
            <div className="border-b-2 border-dashed border-primary/40 flex-1 h-5"></div>
          </div>
          <div className="flex items-center gap-2">
            <span>3. O dia de descanso é sábado. The rest day is</span>
            <div className="border-b-2 border-dashed border-primary/40 flex-1 h-5"></div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-love/20 to-pink/10 p-2 rounded-xl">
        <p className="text-xs text-foreground text-center font-bold">
          🙏 "Este é o dia que o Senhor fez; regozijemo-nos e alegremo-nos nele." - Salmo 118:24
        </p>
      </div>
    </div>
  );
};

export default DaysOfWeekPage;
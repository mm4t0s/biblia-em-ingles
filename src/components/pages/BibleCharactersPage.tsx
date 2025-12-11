import { Users, Star, Sparkles } from "lucide-react";

const BibleCharactersPage = () => {
  const characters = [
    { english: "JESUS", description: "Filho de Deus", color: "bg-love/20 border-love", emoji: "👑" },
    { english: "MARY", description: "Mãe de Jesus", color: "bg-pink/20 border-pink", emoji: "👩" },
    { english: "MOSES", description: "Líder de Israel", color: "bg-orange/20 border-orange", emoji: "🏔️" },
    { english: "DAVID", description: "Rei pastor", color: "bg-heaven/20 border-heaven", emoji: "🎵" },
    { english: "NOAH", description: "Construiu a arca", color: "bg-teal/20 border-teal", emoji: "🚢" },
    { english: "ABRAHAM", description: "Pai da fé", color: "bg-growth/20 border-growth", emoji: "⭐" },
    { english: "JOSEPH", description: "O sonhador", color: "bg-purple/20 border-purple", emoji: "🌾" },
    { english: "DANIEL", description: "Na cova dos leões", color: "bg-light/20 border-light", emoji: "🦁" },
  ];

  const quiz = [
    { question: "Quem construiu a arca?", options: ["MOSES", "NOAH", "DAVID"] },
    { question: "Quem foi para a cova dos leões?", options: ["DANIEL", "JOSEPH", "ABRAHAM"] },
    { question: "Quem era pastor e virou rei?", options: ["MOSES", "JESUS", "DAVID"] },
  ];

  return (
    <div className="h-full flex flex-col justify-start space-y-2 sm:space-y-3 px-1 sm:px-2 overflow-y-auto">
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <div className="bg-gradient-to-r from-love to-pink p-1.5 sm:p-2 rounded-lg sm:rounded-xl">
          <Users className="h-4 w-4 sm:h-6 sm:w-6 text-primary-foreground" />
        </div>
        <h2 className="text-lg sm:text-2xl font-black bg-gradient-to-r from-love to-pink text-transparent bg-clip-text text-center">
          👥 Personagens Bíblicos!
        </h2>
      </div>

      <div className="bg-gradient-to-r from-pink/10 to-love/10 p-1.5 sm:p-2 rounded-lg sm:rounded-xl flex items-center justify-center gap-1 sm:gap-2">
        <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-pink" />
        <p className="text-[9px] sm:text-xs text-foreground text-center">
          <strong>Nomes em inglês dos heróis da Bíblia!</strong>
        </p>
      </div>

      <div className="grid grid-cols-4 gap-1 sm:gap-2">
        {characters.map((char, index) => (
          <div key={index} className={`${char.color} border p-1 sm:p-2 rounded-lg sm:rounded-xl text-center`}>
            <span className="text-lg sm:text-2xl">{char.emoji}</span>
            <p className="text-[9px] sm:text-sm font-black text-foreground">{char.english}</p>
            <p className="text-[7px] sm:text-[9px] text-muted-foreground">{char.description}</p>
          </div>
        ))}
      </div>

      <div className="bg-card p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-dashed border-primary/30 flex-1">
        <h3 className="text-[10px] sm:text-sm font-bold text-foreground mb-1.5 sm:mb-2 flex items-center justify-center gap-1 sm:gap-2">
          <Star className="h-3 w-3 sm:h-4 sm:w-4 text-light" />
          Quiz: Marque em INGLÊS!
        </h3>
        <div className="space-y-1.5 sm:space-y-2">
          {quiz.map((q, index) => (
            <div key={index} className="bg-muted/30 p-1.5 sm:p-2 rounded-lg">
              <p className="text-[9px] sm:text-xs font-bold text-foreground mb-1 text-center">{q.question}</p>
              <div className="flex gap-1 sm:gap-2 justify-center flex-wrap">
                {q.options.map((opt, optIndex) => (
                  <div key={optIndex} className="flex items-center gap-0.5 sm:gap-1">
                    <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 border-2 border-primary rounded-sm"></div>
                    <span className="text-[8px] sm:text-xs text-foreground">{opt}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BibleCharactersPage;
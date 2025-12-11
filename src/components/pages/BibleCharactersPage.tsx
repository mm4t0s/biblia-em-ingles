import { Users, Star, Sparkles } from "lucide-react";

const BibleCharactersPage = () => {
  const characters = [
    { english: "JESUS", description: "O Filho de Deus", color: "bg-love/20 border-love", emoji: "👑" },
    { english: "MARY", description: "Maria, mãe de Jesus", color: "bg-pink/20 border-pink", emoji: "👩" },
    { english: "MOSES", description: "Moisés, líder de Israel", color: "bg-orange/20 border-orange", emoji: "🏔️" },
    { english: "DAVID", description: "Davi, o rei pastor", color: "bg-heaven/20 border-heaven", emoji: "🎵" },
    { english: "NOAH", description: "Noé, construiu a arca", color: "bg-teal/20 border-teal", emoji: "🚢" },
    { english: "ABRAHAM", description: "Abraão, pai da fé", color: "bg-growth/20 border-growth", emoji: "⭐" },
    { english: "JOSEPH", description: "José, sonhador", color: "bg-purple/20 border-purple", emoji: "🌾" },
    { english: "DANIEL", description: "Daniel, na cova dos leões", color: "bg-light/20 border-light", emoji: "🦁" },
  ];

  const quiz = [
    { question: "Quem construiu a arca?", options: ["MOSES", "NOAH", "DAVID"], answer: "NOAH" },
    { question: "Quem foi para a cova dos leões?", options: ["DANIEL", "JOSEPH", "ABRAHAM"], answer: "DANIEL" },
    { question: "Quem era pastor e virou rei?", options: ["MOSES", "JESUS", "DAVID"], answer: "DAVID" },
  ];

  return (
    <div className="h-full flex flex-col justify-start space-y-3 px-2 overflow-y-auto">
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-r from-love to-pink p-2 rounded-xl">
          <Users className="h-6 w-6 text-primary-foreground" />
        </div>
        <h2 className="text-2xl font-black bg-gradient-to-r from-love to-pink text-transparent bg-clip-text">
          👥 Personagens Bíblicos!
        </h2>
      </div>

      <div className="bg-gradient-to-r from-pink/10 to-love/10 p-2 rounded-xl flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-pink" />
        <p className="text-xs text-foreground">
          <strong>Aprenda os nomes em inglês dos heróis da Bíblia!</strong>
        </p>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {characters.map((char, index) => (
          <div key={index} className={`${char.color} border-2 p-2 rounded-xl text-center`}>
            <span className="text-2xl">{char.emoji}</span>
            <p className="text-sm font-black text-foreground">{char.english}</p>
            <p className="text-[9px] text-muted-foreground">{char.description}</p>
          </div>
        ))}
      </div>

      <div className="bg-card p-3 rounded-xl border-2 border-dashed border-primary/30">
        <h3 className="text-sm font-bold text-foreground mb-2 flex items-center gap-2">
          <Star className="h-4 w-4 text-light" />
          Quiz: Marque a resposta certa em INGLÊS!
        </h3>
        <div className="space-y-2">
          {quiz.map((q, index) => (
            <div key={index} className="bg-muted/30 p-2 rounded-lg">
              <p className="text-xs font-bold text-foreground mb-1">{q.question}</p>
              <div className="flex gap-2">
                {q.options.map((opt, optIndex) => (
                  <div key={optIndex} className="flex items-center gap-1">
                    <div className="w-3 h-3 border-2 border-primary rounded-sm"></div>
                    <span className="text-xs text-foreground">{opt}</span>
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
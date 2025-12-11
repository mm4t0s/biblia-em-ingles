import { BookOpen, Star } from "lucide-react";

const BibleVersesPage = () => {
  const verses = [
    {
      english: "God is _______.",
      portuguese: "Deus é amor.",
      reference: "1 João 4:8",
      answer: "LOVE",
      color: "border-love bg-love/10"
    },
    {
      english: "The Lord is my _______.",
      portuguese: "O Senhor é meu pastor.",
      reference: "Salmo 23:1",
      answer: "SHEPHERD",
      color: "border-growth bg-growth/10"
    },
    {
      english: "Jesus is the _______ of the world.",
      portuguese: "Jesus é a luz do mundo.",
      reference: "João 8:12",
      answer: "LIGHT",
      color: "border-light bg-light/10"
    },
    {
      english: "Be strong and have _______.",
      portuguese: "Seja forte e corajoso.",
      reference: "Josué 1:9",
      answer: "COURAGE",
      color: "border-orange bg-orange/10"
    },
    {
      english: "I can do all things through Christ who gives me _______.",
      portuguese: "Posso todas as coisas naquele que me fortalece.",
      reference: "Filipenses 4:13",
      answer: "STRENGTH",
      color: "border-purple bg-purple/10"
    },
    {
      english: "The Lord gives _______ to his people.",
      portuguese: "O Senhor dá paz ao seu povo.",
      reference: "Salmo 29:11",
      answer: "PEACE",
      color: "border-heaven bg-heaven/10"
    },
  ];

  return (
    <div className="h-full flex flex-col justify-start space-y-3 px-2 overflow-y-auto">
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-r from-love to-orange p-2 rounded-xl">
          <BookOpen className="h-6 w-6 text-primary-foreground" />
        </div>
        <h2 className="text-2xl font-black bg-gradient-to-r from-love to-orange text-transparent bg-clip-text">
          📖 Versículos para Completar!
        </h2>
      </div>

      <div className="bg-gradient-to-r from-light/10 to-pink/10 p-2 rounded-xl flex items-center gap-2">
        <Star className="h-5 w-5 text-light" />
        <p className="text-xs text-foreground">
          <strong>Complete os versículos em inglês!</strong> Use as palavras: LOVE, SHEPHERD, LIGHT, COURAGE, STRENGTH, PEACE
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {verses.map((verse, index) => (
          <div key={index} className={`${verse.color} border-2 p-3 rounded-xl`}>
            <p className="text-xs text-muted-foreground mb-1">{verse.reference}</p>
            <p className="text-sm font-bold text-foreground mb-2">
              🇺🇸 {verse.english}
            </p>
            <p className="text-xs text-muted-foreground italic">
              🇧🇷 {verse.portuguese}
            </p>
            <div className="mt-2 border-b-2 border-dashed border-foreground/30 h-6"></div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-purple/20 to-primary/10 p-3 rounded-xl border-2 border-primary/30">
        <p className="text-xs text-foreground font-bold text-center">
          ✍️ Escolha seu versículo favorito e escreva completo em inglês:
        </p>
        <div className="mt-2 space-y-2">
          <div className="border-b-2 border-dashed border-primary/40 h-8"></div>
          <div className="border-b-2 border-dashed border-primary/40 h-8"></div>
        </div>
      </div>
    </div>
  );
};

export default BibleVersesPage;